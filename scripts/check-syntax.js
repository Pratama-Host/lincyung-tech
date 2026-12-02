#!/usr/bin/env node
import { fileURLToPath as __f2p } from 'url';
const __filename = __f2p(import.meta.url);
const __dirname = __filename.replace(/[\/][^\/]*$/, '');
'use strict';

import fs from 'fs';
import path from 'path';
import vm from 'vm';
import __imp0 from 'child_process';
const { spawnSync } = __imp0;

const root = path.resolve(__dirname, '..');
const ignored = new Set(['node_modules', '.git', 'session', 'jadibot-session']);
const files = [];

function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.name.startsWith('.') && entry.name !== '.github') continue;
        if (ignored.has(entry.name)) continue;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.isFile() && /\.(?:js|cjs|mjs)$/.test(entry.name)) files.push(full);
    }
}

walk(root);
let failed = 0;
let checkedInProcess = 0;
let checkedEsm = 0;

for (const file of files) {
    const relative = path.relative(root, file);
    if (file.endsWith('.mjs')) {
        const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
        if (result.status !== 0) {
            failed += 1;
            process.stderr.write(`\n[SYNTAX ERROR] ${relative}\n${result.stderr || result.stdout}`);
        }
        checkedEsm += 1;
        continue;
    }

    try {
        new vm.Script(fs.readFileSync(file, 'utf8'), { filename: relative });
        checkedInProcess += 1;
    } catch (error) {
        failed += 1;
        process.stderr.write(`\n[SYNTAX ERROR] ${relative}\n${error.stack || error.message}\n`);
    }
}

if (failed) {
    process.stderr.write(`\n${failed}/${files.length} berkas gagal pemeriksaan sintaks.\n`);
    process.exit(1);
}
process.stdout.write(`SYNTAX CHECK: PASS (${files.length} berkas; ${checkedInProcess} JS/CJS, ${checkedEsm} ESM).\n`);
