'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { buildAliasPlan, extractCommandList } = require('../src/utils/command-aliases');

const ROOT = path.resolve(__dirname, '..');
const PLUGINS = path.join(ROOT, 'src', 'bot', 'plugins');

function walk(dir, out = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            if (!entry.name.startsWith('_')) walk(full, out);
        } else if (entry.isFile() && entry.name.endsWith('.js') && !entry.name.startsWith('_')) {
            out.push(full);
        }
    }
    return out;
}

function collectActions() {
    const entries = [];
    for (const file of walk(PLUGINS)) {
        const source = fs.readFileSync(file, 'utf8');
        const decl = extractCommandList(source);
        if (decl.kind === 'none') continue;
        // Mirror the runtime loader's `toRelativeName` (relative to the plugins dir) so the
        // deterministic hash-suffix fallback alias matches the one that ships at runtime.
        const rel = path.relative(PLUGINS, file).split(path.sep).join('/');
        const category = rel.split('/')[0] || '';
        entries.push({ fileName: rel, category, source, commands: decl.commands });
    }
    // The runtime loader derives aliases from one global plan; the tests must inspect that same plan.
    return [...buildAliasPlan(entries).values()].flat();
}

function actionKey(action) {
    return action.file + '#' + action.canonical;
}

test('every logical action exposes exactly three unique, well-formed aliases', () => {
    const actions = collectActions();
    assert.ok(actions.length > 0, 'expected at least one logical action');
    for (const action of actions) {
        assert.equal(action.aliases.length, 3, `action ${actionKey(action)} must expose three aliases`);
        assert.equal(new Set(action.aliases).size, 3, `action ${actionKey(action)} aliases must be unique`);
        for (const alias of action.aliases) {
            assert.match(alias, /^[a-z0-9][a-z0-9_-]{0,63}$/, `alias ${alias} must be lowercase and space-free`);
        }
    }
});

test('generated aliases are globally unique across all logical actions', () => {
    const actions = collectActions();
    const owners = new Map();
    for (const action of actions) {
        for (const alias of action.aliases) {
            if (!owners.has(alias)) owners.set(alias, new Set());
            owners.get(alias).add(actionKey(action));
        }
    }
    const collisions = [...owners]
        .filter(([, set]) => set.size > 1)
        .map(([alias, set]) => `${alias} -> ${[...set].join(', ')}`);
    assert.deepEqual(collisions, [], 'aliases must not collide across logical actions');
});

test('no generated alias shadows another action original command', () => {
    const actions = collectActions();
    const originalOwners = new Map();
    for (const action of actions) {
        for (const original of action.originals || []) {
            if (!originalOwners.has(original)) originalOwners.set(original, new Set());
            originalOwners.get(original).add(actionKey(action));
        }
    }
    const shadows = [];
    for (const action of actions) {
        const key = actionKey(action);
        for (const alias of action.aliases) {
            const owners = originalOwners.get(alias);
            if (!owners) continue;
            const foreign = [...owners].filter((owner) => owner !== key);
            if (foreign.length) shadows.push(`${alias} (${key}) shadows original of ${foreign.join(', ')}`);
        }
    }
    assert.deepEqual(shadows, [], 'aliases must not shadow a foreign action original');
});
