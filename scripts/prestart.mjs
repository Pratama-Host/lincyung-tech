#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packageJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const dependencies = Object.keys(packageJson.dependencies || {});
const missing = dependencies.filter((name) => {
    const packagePath = path.join(root, 'node_modules', name, 'package.json');
    return !fs.existsSync(packagePath);
});

if (missing.length === 0) process.exit(0);

console.log('[Prestart] Dependencies missing:', missing.join(', '));
console.log('[Prestart] Running npm install before startup...');
const result = spawnSync('npm', ['install', '--no-audit', '--no-fund', '--fetch-retries=5'], {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32'
});

if (result.error) {
    console.error('[Prestart] npm install failed:', result.error.message);
    process.exit(1);
}
process.exit(result.status ?? 1);
