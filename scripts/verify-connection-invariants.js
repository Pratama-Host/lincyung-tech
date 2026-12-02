#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const readJson = (relative) => JSON.parse(fs.readFileSync(path.join(root, relative), 'utf8'));
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');
const contract = readJson('docs/connection-invariants.json');
const pkg = readJson('package.json');
const failures = [];
const warnings = [];
const expect = (condition, message) => { if (!condition) failures.push(message); };

expect(pkg.type === contract.runtime.moduleType, 'package.json harus menggunakan ESM pada root.');
expect(pkg.engines?.node === contract.runtime.node, 'engines.node tidak sesuai persyaratan Baileys.');
expect(pkg.dependencies?.[contract.baileys['package']] === contract.baileys.version, 'spesifikasi Baileys resmi v7 tidak sesuai.');
expect(!pkg.dependencies?.['@zervonexx/baileys'], 'paket @zervonexx/baileys tidak boleh menjadi dependency.');
expect(pkg.scripts?.prestart === 'node scripts/prestart.mjs', 'prestart harus memakai bootstrap ESM.');
expect(pkg.scripts?.['check:baileys'] === 'node scripts/check-baileys-v7.mjs', 'npm check:baileys harus tersedia.');
expect(fs.existsSync(path.join(root, 'scripts/check-baileys-v7.mjs')), 'Baileys v7 import smoke check harus tersedia.');

const esmEntry = read('index.js');
const cjsEntry = read('index.cjs');
const settings = read('settings.cjs');
const bot = read('src/core/bot.js');
const message = read('src/core/message.js');
const memoryStore = read('src/core/memory-store.js');

expect(esmEntry.includes("from '@whiskeysockets/baileys'") && esmEntry.includes("await import('./index.cjs')"), 'index.js harus memuat Baileys melalui ESM sebelum adapter CJS.');
expect(cjsEntry.includes("require('./settings.cjs')"), 'adapter startup harus memuat settings.cjs.');
expect(cjsEntry.includes('Legacy v6 fork patches skipped'), 'patch internal fork v6 harus dilewati pada Baileys v7.');
expect(settings.includes("process.env.MONGO_URI || ''"), 'URI database harus dibaca dari MONGO_URI environment variable.');
expect(!settings.toLowerCase().includes('mongodb+srv://'), 'kredensial MongoDB tidak boleh ditanam di source code.');
expect(bot.includes('__LINCYUNG_BAILEYS__') && bot.includes("Browsers.ubuntu('Chrome')"), 'core socket harus memakai namespace ESM Baileys v7 dan browser preset.');
expect(!bot.includes('makeInMemoryStore') && bot.includes('createInMemoryStore()'), 'core socket harus memakai in-memory store adapter kompatibel v7.');
expect(bot.includes('lid-mapping.update'), 'core socket harus menyimpan event pemetaan LID/PN.');
expect(message.includes('__LINCYUNG_BAILEYS__') && message.includes('WebMessageInfo.create('), 'message serializer harus memakai namespace ESM dan protobuf create().');
expect(!message.includes('.fromObject(') && !message.includes('WebMessageInfo.toObject'), 'API protobuf lama fromObject/toObject harus dihapus.');
expect(memoryStore.includes('messages.delete') && memoryStore.includes('messaging-history.set'), 'memory store harus menangani delete dan sinkronisasi riwayat.');

expect(readJson('src/package.json').type === 'module', 'src/ harus menggunakan native ESM.');
for (const scope of ['scripts/package.json', 'test/package.json']) {
    expect(readJson(scope).type === 'commonjs', scope + ' masih menunggu migrasi script/test ke ESM.');
}

try {
    const lock = readJson('package-lock.json');
    const lockedSpec = lock.packages?.['']?.dependencies?.[contract.baileys['package']];
    if (lockedSpec !== contract.baileys.version) {
        warnings.push('package-lock.json belum diselaraskan; jalankan npm install sebelum npm ci/deploy.');
    }
} catch (error) {
    warnings.push('package-lock.json belum dapat dibaca: ' + error.message);
}

if (failures.length) {
    process.stderr.write('CONNECTION / ESM INVARIANT CHECK: FAILED\n');
    failures.forEach((item) => process.stderr.write('- ' + item + '\n'));
    process.exit(1);
}

process.stdout.write('CONNECTION / ESM INVARIANT CHECK: PASS\n');
process.stdout.write('- ESM bootstrap, Baileys v7, CJS scopes, store adapter, protobuf, LID, dan secret boundary tervalidasi.\n');
warnings.forEach((item) => process.stdout.write('[WARN] ' + item + '\n'));
