#!/usr/bin/env node
/**
 * CJS → ESM codemod for the Lincyung Tech src/ tree.
 *
 * Transforms (top-level only):
 *   require('x')                          → import 'x'
 *   const X = require('x')                → import X from 'x'
 *   const { a, b } = require('x')         → import { a, b } from 'x'
 *   const X = require('x').prop           → import * as __X_ns from 'x'; const X = __X_ns.prop
 *   module.exports = require('x')         → export { default } from 'x'; export * from 'x'
 *   module.exports = { a, b } (shorthand) → export { a, b }; export default { a, b }
 *   module.exports = { name: 'x', ... }   → export default { ... }
 *   module.exports = Ident                → export default Ident
 *   __dirname / __filename                → fileURLToPath(import.meta.url) based
 *
 * Relative specifiers get a .js extension added.
 * Self-reload blocks (require.cache + fs.watchFile on __filename) are removed.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = process.argv[2] ? process.argv[2] : join(process.cwd(), 'src');
const DRY_RUN = process.argv.includes('--dry-run');

// Files with patterns that need manual handling — skip the codemod for these.
const SKIP_FILES = new Set([
    'src/core/plugins.js',
    'src/core/database.js',
    'src/core/message.js',
    'src/bot/handlers/command.js',
    'src/bot/handlers/menu.js',
    'src/services/updater.js',
    'src/services/youtube.js',
    'src/utils/helpers.js',
    'src/utils/plugin-inspector.js',
    'src/bot/plugins/extras/_helper.js',
    'src/bot/plugins/owner/addplugin.js',
    'src/bot/plugins/tools/_helper.js',
    'src/bot/plugins/group/_helper.js',
    'src/bot/plugins/setup/_helper.js',
    'src/bot/plugins/audio/_helper.js',
    'src/bot/plugins/call/_helper.js',
    'src/bot/plugins/inspector/_helper.js',
    'src/bot/plugins/richgame/_helper.js',
    'src/bot/plugins/sticker/stikerly.js',
]);

function walk(dir, out = []) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (entry.name.startsWith('.')) continue;
        const full = join(dir, entry.name);
        if (entry.isDirectory()) walk(full, out);
        else if (entry.isFile() && entry.name.endsWith('.js')) out.push(full);
    }
    return out;
}

function relPath(full) {
    return relative(process.cwd(), full).replace(/\\/g, '/');
}

function needsJsExt(spec) {
    if (!spec.startsWith('.')) return false; // bare specifier
    const ext = extname(spec);
    if (ext === '.js' || ext === '.json' || ext === '.mjs' || ext === '.cjs' || ext === '.node') return false;
    return true;
}

function fixSpec(spec) {
    if (needsJsExt(spec)) return spec + '.js';
    return spec;
}

// Determine whether an object literal body is shorthand-only (just identifiers,
// no methods, no key:value, no computed/string keys).
function isShorthandOnlyObject(body) {
    // body is the text between the outermost { and }
    const props = splitTopLevel(body, ',');
    if (props.length === 0) return false;
    for (const raw of props) {
        const p = raw.trim();
        if (!p) continue;
        // Method: name(...) {  or async name(...) {  or get/set ...
        if (/^(async\s+)?[A-Za-z_$][\w$]*\s*[\*]?\s*\(/.test(p)) return false;
        if (/^(get|set)\s+[A-Za-z_$]/.test(p)) return false;
        // key: value (including 'key': value and [key]: value)
        if (/^['"`]/.test(p) || /^\[/.test(p)) return false;
        if (/^[A-Za-z_$][\w$]*\s*:/.test(p)) return false;
        // shorthand identifier
        if (!/^[A-Za-z_$][\w$]*$/.test(p)) return false;
    }
    return true;
}

function splitTopLevel(str, sep) {
    const out = [];
    let depth = 0, cur = '', inStr = null, escape = false;
    for (let i = 0; i < str.length; i++) {
        const c = str[i];
        if (inStr) {
            cur += c;
            if (escape) escape = false;
            else if (c === '\\') escape = true;
            else if (c === inStr) inStr = null;
            continue;
        }
        if (c === '"' || c === "'" || c === '`') { inStr = c; cur += c; continue; }
        if (c === '{' || c === '[' || c === '(') depth++;
        else if (c === '}' || c === ']' || c === ')') depth--;
        if (c === sep && depth === 0) { out.push(cur); cur = ''; }
        else cur += c;
    }
    if (cur.trim()) out.push(cur);
    return out;
}

// Extract the object literal starting at `module.exports = {` and find the matching brace.
function extractObjectLiteral(src, startIdx) {
    // startIdx points at the '{'
    let depth = 0, inStr = null, escape = false, i = startIdx;
    for (; i < src.length; i++) {
        const c = src[i];
        if (inStr) {
            if (escape) escape = false;
            else if (c === '\\') escape = true;
            else if (c === inStr) inStr = null;
            continue;
        }
        if (c === '"' || c === "'" || c === '`') { inStr = c; continue; }
        if (c === '{') depth++;
        else if (c === '}') { depth--; if (depth === 0) { i++; break; } }
    }
    return { text: src.slice(startIdx, i), end: i };
}

function transformExports(src) {
    // 1. module.exports = require('x');  → re-export
    src = src.replace(
        /module\.exports\s*=\s*require\(\s*['"]([^'"]+)['"]\s*\)\s*;?/g,
        (_, spec) => {
            const s = fixSpec(spec);
            return `export { default } from '${s}';\nexport * from '${s}';`;
        }
    );

    // 2. module.exports = { ... };  — handle object literal
    let result = '';
    let idx = 0;
    while (idx < src.length) {
        const m = src.indexOf('module.exports', idx);
        if (m === -1) { result += src.slice(idx); break; }
        result += src.slice(idx, m);
        // find the '=' after module.exports
        const eq = src.indexOf('=', m);
        if (eq === -1) { result += 'module.exports'; idx = m + 'module.exports'.length; continue; }
        const afterEq = src.slice(eq + 1).match(/^\s*/);
        const valStart = eq + 1 + (afterEq ? afterEq[0].length : 0);
        const rest = src.slice(valStart);

        if (rest.startsWith('{')) {
            const { text, end } = extractObjectLiteral(src, valStart);
            const body = text.slice(1, -1);
            if (isShorthandOnlyObject(body)) {
                const names = splitTopLevel(body, ',').map(s => s.trim()).filter(Boolean);
                result += `export { ${names.join(', ')} };\nexport default { ${names.join(', ')} };`;
            } else {
                result += `export default ${text};`;
            }
            // skip trailing semicolon if present
            let next = end;
            while (src[next] === ' ' || src[next] === '\t') next++;
            if (src[next] === ';') next++;
            idx = next;
        } else {
            // module.exports = Ident; or module.exports = expr;
            // grab until ; at top level (within reason)
            let depth = 0, inStr = null, escape = false, j = valStart;
            for (; j < src.length; j++) {
                const c = src[j];
                if (inStr) {
                    if (escape) escape = false;
                    else if (c === '\\') escape = true;
                    else if (c === inStr) inStr = null;
                    continue;
                }
                if (c === '"' || c === "'" || c === '`') { inStr = c; continue; }
                if (c === '(' || c === '[' || c === '{') depth++;
                else if (c === ')' || c === ']' || c === '}') depth--;
                else if (c === ';' && depth === 0) { j++; break; }
            }
            const expr = src.slice(valStart, j).replace(/;$/, '').trim();
            result += `export default ${expr};`;
            idx = j;
        }
    }
    src = result;

    // 3. Remove any leftover 'module.exports.' assignments (rare; convert if needed)
    return src;
}

// Remove self-reload blocks: "let file = require.resolve(__filename); ... require(file);"
function removeSelfReloadBlocks(src) {
    // Pattern: a block that uses require.resolve(__filename) + fs.watchFile + require.cache + require(file)
    // We remove from the line that declares `file = require.resolve(__filename)` through the closing of the watchFile callback.
    const re = /\n?[ \t]*let\s+\w+\s*=\s*require\.resolve\(__filename\);[\s\S]*?require\(\w+\)\s*;?\s*\}\);?/g;
    return src.replace(re, '');
}

function transformRequires(src) {
    const imports = [];
    const usedNames = new Set();

    // Helper to add import and collect
    function addImport(line) {
        imports.push(line);
    }

    // We'll process line by line but allow multi-line destructuring.
    // Strategy: find require( at top level (column 0 or after leading whitespace that is just indent of top-level stmt).
    // Simpler: match statements that begin with `const ... = require(` or bare `require(` at the start of a line
    // (allowing leading whitespace that is a single indent level — but to be safe, only column 0).
    // To handle multi-line, we scan.

    let out = '';
    let i = 0;
    const lines = src.split('\n');
    const keptLines = [];
    let pending = '';

    for (let li = 0; li < lines.length; li++) {
        const line = lines[li];
        // Accumulate multi-line statements that contain require(
        if (pending) {
            pending += '\n' + line;
            if (line.includes(';')) {
                processRequireStatement(pending);
                pending = '';
            }
            continue;
        }
        // Top-level require statement (column 0, not inside a block)
        const trimmed = line.trimStart();
        const isTopLevel = line === trimmed; // no leading whitespace
        if (isTopLevel && /^(?:const|let|var)\s+/.test(trimmed) && trimmed.includes('require(')) {
            if (line.includes(';')) {
                processRequireStatement(line);
            } else {
                pending = line;
            }
            continue;
        }
        if (isTopLevel && /^require\(/.test(trimmed)) {
            if (line.includes(';')) {
                processRequireStatement(line);
            } else {
                pending = line;
            }
            continue;
        }
        keptLines.push(line);
    }
    if (pending) processRequireStatement(pending);

    function processRequireStatement(stmt) {
        const trimmed = stmt.trim();
        // side-effect only: require('x');
        let m = trimmed.match(/^require\(\s*['"]([^'"]+)['"]\s*\)\s*;?$/);
        if (m) {
            addImport(`import '${fixSpec(m[1])}';`);
            return;
        }
        // const { a, b } = require('x');
        m = trimmed.match(/^(?:const|let|var)\s*\{([^}]*)\}\s*=\s*require\(\s*['"]([^'"]+)['"]\s*\)\s*;?$/s);
        if (m) {
            const names = m[1].trim();
            addImport(`import { ${names} } from '${fixSpec(m[2])}';`);
            return;
        }
        // const X = require('x').prop;
        m = trimmed.match(/^(?:const|let|var)\s+(\w+)\s*=\s*require\(\s*['"]([^'"]+)['"]\s*\)\.(\w+)\s*;?$/);
        if (m) {
            const local = m[1];
            const spec = fixSpec(m[2]);
            const prop = m[3];
            const ns = `__${local}_ns`;
            addImport(`import * as ${ns} from '${spec}';`);
            keptLines.push(`const ${local} = ${ns}.${prop};`);
            return;
        }
        // const X = require('x');
        m = trimmed.match(/^(?:const|let|var)\s+(\w+)\s*=\s*require\(\s*['"]([^'"]+)['"]\s*\)\s*;?$/);
        if (m) {
            addImport(`import ${m[1]} from '${fixSpec(m[2])}';`);
            return;
        }
        // Could not transform — keep as-is (will likely break in ESM; flagged for manual review)
        keptLines.push(stmt);
        console.warn(`  [!] Unhandled require statement: ${trimmed.slice(0, 120)}`);
    }

    // Reassemble: put imports at top, then kept lines.
    // Remove duplicate imports.
    const seen = new Set();
    const uniqueImports = [];
    for (const imp of imports) {
        if (!seen.has(imp)) { seen.add(imp); uniqueImports.push(imp); }
    }
    return uniqueImports.join('\n') + (uniqueImports.length ? '\n' : '') + keptLines.join('\n');
}

function transformDirnameFilename(src) {
    if (!src.includes('__dirname') && !src.includes('__filename')) return src;
    const prelude = `import { fileURLToPath } from 'node:url';\nimport { dirname as __pathDirname } from 'node:path';\nconst __filename = fileURLToPath(import.meta.url);\nconst __dirname = __pathDirname(__filename);`;
    // Avoid duplicate if already present
    if (src.includes('fileURLToPath(import.meta.url)')) return src;
    return prelude + '\n' + src;
}

function processFile(full) {
    const rel = relPath(full);
    if (SKIP_FILES.has(rel)) return { skipped: true, rel };

    let src = readFileSync(full, 'utf8');
    const original = src;

    src = removeSelfReloadBlocks(src);
    src = transformExports(src);
    src = transformRequires(src);
    src = transformDirnameFilename(src);

    // Remove 'use strict' (not needed in ESM)
    src = src.replace(/^['"]use strict['"];?\s*\n?/, '');

    if (src !== original) {
        if (!DRY_RUN) writeFileSync(full, src, 'utf8');
        return { changed: true, rel };
    }
    return { unchanged: true, rel };
}

const files = walk(ROOT);
let changed = 0, unchanged = 0, skipped = 0;
const unhandled = [];

// Capture warnings from processRequireStatement
const origWarn = console.warn;
console.warn = (...a) => { unhandled.push(a.join(' ')); origWarn(...a); };

for (const f of files) {
    const r = processFile(f);
    if (r.skipped) skipped++;
    else if (r.changed) changed++;
    else unchanged++;
}

console.warn = origWarn;

console.log(`\n=== CJS→ESM codemod (${DRY_RUN ? 'DRY RUN' : 'APPLIED'}) ===`);
console.log(`Files scanned: ${files.length}`);
console.log(`Changed: ${changed}`);
console.log(`Unchanged: ${unchanged}`);
console.log(`Skipped (manual): ${skipped}`);
if (unhandled.length) {
    console.log(`\nUnhandled require statements (${unhandled.length}):`);
    for (const u of unhandled) console.log('  ' + u);
}
