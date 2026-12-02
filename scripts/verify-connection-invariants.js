#!/usr/bin/env node
import { fileURLToPath as __f2p } from 'url';
const __filename = __f2p(import.meta.url);
const __dirname = __filename.replace(/[\/][^\/]*$/, '');
'use strict';

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const ROOT = path.resolve(__dirname, '..');
const CONTRACT_PATH = path.join(ROOT, 'docs', 'connection-invariants.json');
const contract = JSON.parse(fs.readFileSync(CONTRACT_PATH, 'utf8'));

function stableHash(value) {
    // Recursive stable serialization keeps object key order deterministic.
    const stable = (input) => {
        if (Array.isArray(input)) return input.map(stable);
        if (input && typeof input === 'object') {
            return Object.fromEntries(Object.keys(input).sort().map((key) => [key, stable(input[key])]));
        }
        return input;
    };
    return crypto.createHash('sha256').update(JSON.stringify(stable(value))).digest('hex');
}

function fileHash(relativePath) {
    const bytes = fs.readFileSync(path.join(ROOT, relativePath));
    return crypto.createHash('sha256').update(bytes).digest('hex');
}

function normalizedMessageHash() {
    // The only approved post-baseline differences in core/message.js are:
    // (1) the CPanel-only bootstrap block was removed; (2) the shared user
    // progression initializer import moved from services/rpg.js to progression.js.
    const file = path.join(ROOT, 'src/core/message.js');
    let source = fs.readFileSync(file, 'utf8');
    const nextPath = "require('../services/progression')";
    const oldPath = "require('../services/rpg')";
    if (!source.includes(nextPath) || source.includes(oldPath)) {
        throw new Error('import progression pada core/message.js tidak sesuai pemetaan yang disetujui');
    }
    source = source.replace(nextPath, oldPath);
    return crypto.createHash('sha256').update(source).digest('hex');
}

const failures = [];
for (const [file, expected] of Object.entries(contract.frozenFiles)) {
    try {
        const actual = file === 'src/core/message.js' ? normalizedMessageHash() : fileHash(file);
        if (actual !== expected) failures.push(`${file}: SHA-256 berubah setelah normalisasi yang diizinkan (expected ${expected}, got ${actual})`);
    } catch (error) {
        failures.push(`${file}: tidak dapat dibaca (${error.message})`);
    }
}

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const lock = JSON.parse(fs.readFileSync(path.join(ROOT, 'package-lock.json'), 'utf8'));
for (const key of ['scripts', 'dependencies', 'optionalDependencies', 'overrides', 'engines']) {
    const actual = stableHash(pkg[key]);
    const expected = contract.packageContract[key];
    if (actual !== expected) failures.push(`package.json ${key}: kontrak berubah`);
}

const lockRoot = lock.packages?.[''] || {};
for (const [key, expected] of [['dependencies', contract.lockContract.rootDependencies], ['engines', contract.lockContract.rootEngines]]) {
    if (stableHash(lockRoot[key]) !== expected) failures.push(`package-lock.json root ${key}: kontrak berubah`);
}

const baileysEntry = lock.packages?.['node_modules/@whiskeysockets/baileys'];
if (stableHash(baileysEntry) !== contract.lockContract.baileysEntry) {
    failures.push('package-lock.json: entri resolusi Baileys berubah');
}
if (pkg.dependencies?.['@whiskeysockets/baileys'] !== contract.lockContract.manifestBaileysSpec) {
    failures.push('package.json: spesifikasi Baileys berubah');
}
if (baileysEntry?.resolved !== contract.lockContract.lockBaileysResolved) {
    failures.push('package-lock.json: URL/commit Baileys berubah');
}

if (failures.length) {
    process.stderr.write('CONNECTION INVARIANT CHECK: FAILED\n');
    for (const failure of failures) process.stderr.write(`- ${failure}\n`);
    process.exitCode = 1;
} else {
    process.stdout.write('CONNECTION INVARIANT CHECK: PASS\n');
    process.stdout.write(`- ${Object.keys(contract.frozenFiles).length - 1} berkas runtime/panel identik dengan source ZIP.\n`);
    process.stdout.write('- src/core/message.js cocok dengan baseline setelah blok inisialisasi CPanel dihapus dan import initializer progres dipetakan ke layanan baru.\n');
    process.stdout.write('- package scripts, runtime dependency contract, dan resolusi Baileys tidak berubah.\n');
    process.stdout.write('- Pemeriksaan ini statis; tidak membuka koneksi WhatsApp.\n');
}
