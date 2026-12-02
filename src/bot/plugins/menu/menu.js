const customReact = require('../../../services/custom-react');
const menuRegistry = require('../../../services/menu-registry');

// Indonesian / colloquial synonyms → the canonical category key understood by menu-registry.
// Anything not listed here is resolved directly by the registry (folder name, `menu-xxx` command,
// global key or title), so new plugins are reachable through `.menu <sub>` without any code change.
const SUB_ALIASES = {
    grup: 'group', gc: 'group', sewa: 'group', manager: 'group', 'group-manager': 'group',
    jaga: 'jagagrup', anti: 'jagagrup', guard: 'jagagrup', pengamanan: 'jagagrup', keamanan: 'jagagrup',
    creator: 'owner', admin: 'owner',
    broadcast: 'jpm', push: 'jpm', pushkontak: 'jpm',
    autojoin: 'join',
    dl: 'download', unduh: 'download', downloader: 'download',
    cari: 'search', play: 'search', pencarian: 'search',
    gemini: 'ai', chatgpt: 'ai',
    premium: 'prem', vip: 'prem',
    amprem: 'am', motion: 'am', 'menu-am': 'am', menuam: 'am',
    make: 'maker', edit: 'maker',
    sticker: 'stiker', brat: 'stiker',
    tool: 'tools', alat: 'tools',
    hiburan: 'fun', lelucon: 'fun',
    stalker: 'stalk',
    islam: 'islami', agama: 'islami',
    ephoto360: 'ephoto', photo: 'ephoto', foto: 'ephoto', efoto: 'ephoto', 'e-photo': 'ephoto',
    games: 'game', permainan: 'game',
    extras: 'extra', baru: 'extra', new: 'extra',
    richgame: 'rich', gamenew: 'rich',
    playcall: 'call', vc: 'call', voip: 'call', panggilan: 'call',
    guild: 'clan',
    inspector: 'lid', jid: 'lid',
    rename: 'setup', config: 'setup', setupbot: 'setup',
    audiofx: 'audio', efekaudio: 'audio', sound: 'audio',
    saluran: 'channel', ch: 'channel',
    ramalan: 'primbon',
    semua: 'all', allmenu: 'all', full: 'all'
};

module.exports = {
    name: 'menu',
    category: 'menu',
    commands: ['menu', 'listmenu', 'mn-menu'],

    async execute(ctx) {
        const { Dinz, m, args, command, Reply, menureply, sendMenuAudio, formatWithPrefix } = ctx;
        const hasCustomReact = customReact.hasCustomReactFor(Dinz, command || 'menu');

        if (!hasCustomReact) {
            await Dinz.sendMessage(m.chat, { react: { text: '⏳', key: m.key } }).catch(() => {});
        }
        try {
            const sub = (args[0] || '').trim().toLowerCase();
            const key = SUB_ALIASES[sub] || sub;
            const def = sub ? menuRegistry.getCategoryByInput(key) : null;
            const block = def ? menuRegistry.getCategoryText(key) : '';

            if (block) {
                await menureply(block, def.all ? { isAllMenu: true } : { focus: def.folder || def.cmd });
                if (def.all) await sendMenuAudio();
            } else {
                await menureply('', { isMainMenu: true });
                await sendMenuAudio();
            }

            if (!hasCustomReact) {
                await Dinz.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
            }
        } catch (err) {
            console.log('menu error:', err.message);
            await Reply(formatWithPrefix(global.mainmenu || global.allmenu));
            await sendMenuAudio();
            if (!hasCustomReact) {
                await Dinz.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
            }
        }
        return true;
    }
};
