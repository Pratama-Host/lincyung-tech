#!/usr/bin/env node
'use strict';

// File-level static inventory only. A plugin file may contain several distinct
// logical actions, so this count is not proof of the three-alias contract.
// Computed declarations and multi-action files require explicit manual grouping.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PLUGINS = path.join(ROOT, 'src', 'bot', 'plugins');

function walk(dir, out = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full, out);
        else if (entry.isFile() && entry.name.endsWith('.js')) out.push(full);
    }
    return out;
}

const distribution = new Map();
const exact = [];
const outliers = [];
const computed = [];
for (const file of walk(PLUGINS)) {
    const source = fs.readFileSync(file, 'utf8');
    const declarations = [...source.matchAll(/\bcommands\s*:\s*\[([\s\S]*?)\]/g)];
    if (!declarations.length) {
        if (/\bcommands\s*:/.test(source)) computed.push(path.relative(ROOT, file));
        continue;
    }
    if (declarations.length !== 1) {
        outliers.push({ file: path.relative(ROOT, file), count: 'multiple declarations' });
        continue;
    }
    const aliases = [...new Set([...declarations[0][1].matchAll(/['"]([^'"]+)['"]/g)]
        .map((match) => match[1].trim().toLowerCase()).filter(Boolean))];
    const count = aliases.length;
    distribution.set(count, (distribution.get(count) || 0) + 1);
    const item = { file: path.relative(ROOT, file), aliases };
    if (count === 3) exact.push(item);
    else outliers.push({ ...item, count });
}

const histogram = [...distribution.entries()].sort((a, b) => a[0] - b[0])
    .map(([count, total]) => `${count} aliases: ${total} plugin(s)`).join('; ');
process.stdout.write(`FILE-LEVEL COMMAND ALIAS INVENTORY: ${exact.length} exactly-three; ${outliers.length} static outlier(s); ${computed.length} computed declaration(s).\n`);
process.stdout.write(`DISTRIBUTION: ${histogram || 'no static arrays'}\n`);
for (const item of outliers) {
    process.stdout.write(`[ALIAS_COUNT ${item.count}] ${item.file}${item.aliases ? ` => ${item.aliases.join(', ')}` : ''}\n`);
}
for (const file of computed) process.stdout.write(`[COMPUTED] ${file}\n`);
