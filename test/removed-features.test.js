'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const exists = (relative) => fs.existsSync(path.join(root, relative));

test('Cloner/Jadibot facade is inert and never starts clone sockets', async () => {
    const manager = require('../src/bot/handlers/jadibot');
    assert.deepEqual(manager.getRunningJadibotSockets(), []);
    assert.deepEqual(await manager.resumeAllJadibot(), { ok: true, disabled: true, resumed: 0 });
    assert.equal(manager.getPendingJadibotPrompt('chat', 'user'), null);
    assert.equal(manager.autoConfigureClone().ok, false);
});

test('Cloner, roleplay, sound and level-up notification plugins are absent', () => {
    for (const relative of [
        'src/bot/plugins/cloner',
        'src/bot/plugins/menu/menu-cloner.js',
        'src/bot/plugins/group/levelupnotif.js',
        'src/bot/plugins/roleplay/roleplay.js',
        'src/bot/plugins/fun/sound.js',
        'src/bot/plugins/menu/menu-roleplay.js'
    ]) assert.equal(exists(relative), false, relative);
});

test('command dispatcher no longer awards automatic XP or exposes clone manager', () => {
    const source = fs.readFileSync(path.join(root, 'src/bot/handlers/command.js'), 'utf8');
    for (const token of ['HITORI_RPG', 'grantCommandExp', 'initRpgUser', 'cekcloner']) {
        assert.equal(source.includes(token), false, token);
    }
});

test('removed features are absent from generated menu content and routing', () => {
    const menuSource = fs.readFileSync(path.join(root, 'src/bot/handlers/menu.js'), 'utf8');
    const menuRoute = fs.readFileSync(path.join(root, 'src/bot/plugins/menu/menu.js'), 'utf8');
    const renderer = fs.readFileSync(path.join(root, 'src/services/menu-renderer.js'), 'utf8');
    for (const source of [menuSource, menuRoute, renderer]) {
        assert.equal(/menuroleplay|menu-roleplay|global\\.menuroleplay/i.test(source), false);
    }
    assert.equal(menuSource.includes('sound1 - sound200'), false);
});
