#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PLUGINS = path.join(ROOT, 'src', 'bot', 'plugins');
const ALLOWED_DUPLICATES = new Map();

function walk(dir, out = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full, out);
        else if (entry.isFile() && entry.name.endsWith('.js')) out.push(full);
    }
    return out;
}

function normalizeRel(file) {
    return path.relative(ROOT, file).split(path.sep).join('/');
}

const commandFiles = new Map();
for (const file of walk(PLUGINS)) {
    const source = fs.readFileSync(file, 'utf8');
    const arrays = source.matchAll(/commands\s*:\s*\[([\s\S]*?)\]/g);
    const local = new Set();
    for (const match of arrays) {
        for (const token of match[1].matchAll(/['"]([^'"]+)['"]/g)) {
            const command = token[1].trim().toLowerCase();
            if (command) local.add(command);
        }
    }
    for (const command of local) {
        if (!commandFiles.has(command)) commandFiles.set(command, new Set());
        commandFiles.get(command).add(normalizeRel(file));
    }
}

const conflicts = [...commandFiles.entries()]
    .filter(([, files]) => files.size > 1)
    .sort(([a], [b]) => a.localeCompare(b));
const unexpected = [];

for (const [command, files] of conflicts) {
    const allowed = ALLOWED_DUPLICATES.get(command);
    const exactMatch = allowed && allowed.size === files.size && [...allowed].every((file) => files.has(file));
    const fileList = [...files].sort();
    if (exactMatch) {
        process.stdout.write(`[allowed fallback] .${command}: ${fileList.join(' <-> ')}\n`);
    } else {
        unexpected.push({ command, files: fileList });
        process.stderr.write(`[CONFLICT] .${command}: ${fileList.join(' <-> ')}\n`);
    }
}

if (unexpected.length) {
    process.stderr.write(`\nDitemukan ${unexpected.length} konflik command yang belum diselesaikan.\n`);
    process.exitCode = 1;
} else {
    process.stdout.write(`\nOK: ${commandFiles.size} command unik; ${conflicts.length} duplikasi terkontrol.\n`);
}
