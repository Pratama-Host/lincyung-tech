'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const packageJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const dependencies = Object.keys(packageJson.dependencies || {});
const missing = dependencies.filter((name) => {
    try {
        require.resolve(name, { paths: [root] });
        return false;
    } catch (_) {
        return true;
    }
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
