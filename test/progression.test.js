'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const originalLoad = Module._load;
Module._load = function (request, parent, isMain) {
    if (request === 'axios') return { get: async () => { throw new Error('network disabled in unit test'); } };
    return originalLoad.call(this, request, parent, isMain);
};
const { HITORI_RPG, initRpgUser } = require('../src/services/progression');
Module._load = originalLoad;

test('shared progression initializes the same user fields and computes XP ranges', () => {
    const user = {};
    const initialized = initRpgUser(user);

    assert.equal(initialized, user);
    assert.equal(user.exp, 0);
    assert.equal(user.level, 0);
    assert.equal(user.role, 'Beginner');
    assert.equal(user.health, 100);
    assert.equal(user.money, 1000);
    assert.deepEqual(HITORI_RPG.xpRange(1), { min: 100, max: 400, xp: 300 });
});

test('shared progression keeps command XP rewards while RPG-only actions are absent', () => {
    const user = { exp: 99, level: 0, money: 1000 };
    initRpgUser(user);
    const originalRandom = Math.random;
    const originalCooldown = global._cmdExpCooldown;
    Math.random = () => 0;
    global._cmdExpCooldown = new Map();

    try {
        const result = HITORI_RPG.grantCommandExp(user, { userKey: 'progression-test', cooldownMs: 0 });
        assert.equal(result.awarded, true);
        assert.equal(result.expGain, 15);
        assert.equal(result.leveledUp, true);
        assert.equal(user.level, 1);
        assert.equal(user.exp, 114);
        assert.equal(user.money, 2750);
        assert.equal(result.moneyBonus, 1750);
    } finally {
        Math.random = originalRandom;
        if (originalCooldown === undefined) delete global._cmdExpCooldown;
        else global._cmdExpCooldown = originalCooldown;
    }

    for (const removedAction of ['adventure', 'shop', 'claim', 'transfer', 'leaderboard', 'mining']) {
        assert.equal(HITORI_RPG[removedAction], undefined, `${removedAction} should not remain in shared progression`);
    }
});
