'use strict';

// Dynamic menu source. Instead of hand-maintaining every command list, the menu is derived
// straight from the loaded plugin registry: each plugin folder becomes a category ("grub"),
// every category exposes its canonical commands sorted alphabetically, and any folder that is
// not part of the curated layout is auto-promoted into its own category. Because the source of
// truth is the live registry, a hot-reload instantly flows through to the rendered menu.

const { chunkCommands } = require('../utils/command-aliases');

function getLoader() {
    // Lazy require: keeps this module importable from inside the plugin loader without a cycle.
    return require('../core/plugins');
}

// Curated category layout. `folder` binds a menu command to a plugin folder; `filter` selects a
// curated subset; `premium` gathers tagged premium commands across every folder.
const MENU_DEFS = [
    { cmd: 'allmenu', globalKey: 'allmenu', all: true, title: 'All Menu', emoji: '📚', desc: 'Tampilkan seluruh perintah bot', group: 'main' },

    { cmd: 'menu-channel', globalKey: 'menuchannel', folder: 'channel', title: 'Menu Channel', emoji: '📡', desc: 'Info & kelola saluran WhatsApp', group: 'main' },
    { cmd: 'menu-owner', globalKey: 'menuowner', folder: 'owner', title: 'Menu Owner', emoji: '👑', desc: 'Kontrol Owner & Pengaturan Bot', group: 'main' },
    { cmd: 'menu-setup', globalKey: 'menusetup', folder: 'setup', title: 'Menu Setup Bot', emoji: '⚙️', desc: 'Rename Bot, Owner, Thumb, Pay & Audio', group: 'main' },
    { cmd: 'menu-group', globalKey: 'menugroup', folder: 'group', title: 'Menu Group', emoji: '👥', desc: 'Manajemen Grup, CekOnline & Sider', group: 'main' },
    { cmd: 'menu-jagagrup', globalKey: 'menujagagrup', folder: 'group', filter: 'jaga', title: 'Menu Jaga Grup', emoji: '🛡️', desc: 'Proteksi Anti-Link, Spam, SWGC & Judol', group: 'main' },
    { cmd: 'menu-rich', globalKey: 'menurich', folder: 'richgame', title: 'Menu Rich & Game', emoji: '🎮', desc: 'Rich HTML Games & Chess Co-op', group: 'main' },
    { cmd: 'menu-lid', globalKey: 'menuinspector', folder: 'inspector', title: 'Menu LID Inspector', emoji: '🪪', desc: 'Cek LID, JID & WA Stalk', group: 'main' },
    { cmd: 'menu-clan', globalKey: 'menuclan', folder: 'clan', title: 'Menu Clan', emoji: '⚔️', desc: 'Guild & Clan War', group: 'main' },

    { cmd: 'menu-ai', globalKey: 'menuai', folder: 'ai', title: 'Menu AI', emoji: '🤖', desc: 'Gemini, ChatGPT, DeepSeek, Flux, dll', group: 'feature' },
    { cmd: 'menu-am', globalKey: 'menuam', folder: 'am', title: 'Menu Alight Motion', emoji: '🎬', desc: 'Alight Motion Auto Bulk & Reseller', group: 'feature' },
    { cmd: 'menu-audio', globalKey: 'menuaudio', folder: 'audio', title: 'Menu Audio Studio', emoji: '🎧', desc: 'Efek Audio FFmpeg (Bassboost, Echo, dll)', group: 'feature' },
    { cmd: 'menu-call', globalKey: 'menucall', folder: 'call', title: 'Menu Call', emoji: '📹', desc: 'PlayCall Video & Musik YouTube', group: 'feature' },
    { cmd: 'menu-download', globalKey: 'menudownload', folder: 'downloader', title: 'Menu Download', emoji: '📥', desc: 'YouTube, TikTok, Instagram, Spotify, dll', group: 'feature' },
    { cmd: 'menu-search', globalKey: 'menusearch', folder: 'search', title: 'Menu Search', emoji: '🔍', desc: 'Play, YTS, Wiki, Kripto, NASA, Cookpad', group: 'feature' },
    { cmd: 'menu-stiker', globalKey: 'menusticker', folder: 'sticker', title: 'Menu Stiker', emoji: '🖼️', desc: 'Sticker, Brat, QC, Smeme, TTP, ATTP', group: 'feature' },
    { cmd: 'menu-maker', globalKey: 'menumaker', folder: 'maker', title: 'Menu Maker', emoji: '🎨', desc: 'HD, Remini, RemoveBG, IQC, dll', group: 'feature' },
    { cmd: 'menu-ephoto', globalKey: 'menuephoto', folder: 'ephoto', title: 'Menu Ephoto360', emoji: '✨', desc: 'Efek Teks Ephoto360', group: 'feature' },
    { cmd: 'menu-game', globalKey: 'menugame', folder: 'game', title: 'Menu Game', emoji: '🎯', desc: 'Mini Games & Tebak-tebakan', group: 'feature' },
    { cmd: 'menu-tools', globalKey: 'menutools', folder: 'tools', title: 'Menu Tools', emoji: '🛠️', desc: 'Tourl, Converter, TTS, OCR, dll', group: 'feature' },
    { cmd: 'menu-extra', globalKey: 'menuextra', folder: 'extras', title: 'Menu Extra', emoji: '🌟', desc: 'Cuaca, TempMail, JOOX, DramaBox', group: 'feature' },
    { cmd: 'menu-fun', globalKey: 'menufun', folder: 'fun', title: 'Menu Fun', emoji: '🎲', desc: 'Confess, Couple, Cek Khodam, dll', group: 'feature' },
    { cmd: 'menu-primbon', globalKey: 'menuprimbon', folder: 'primbon', title: 'Menu Primbon', emoji: '🔮', desc: 'Weton, Zodiak, Ramalan, Tarot', group: 'feature' },
    { cmd: 'menu-stalk', globalKey: 'menustalk', folder: 'stalk', title: 'Menu Stalk', emoji: '🕵️', desc: 'MLBB, FF, Roblox, IG, TikTok', group: 'feature' },
    { cmd: 'menu-islami', globalKey: 'menuislami', folder: 'islami', title: 'Menu Islami', emoji: '🕌', desc: 'Al-Quran, Jadwal Sholat, Doa', group: 'feature' },
    { cmd: 'menu-prem', globalKey: 'menuprem', premium: true, title: 'Menu Premium', emoji: '💎', desc: 'Fitur Khusus User Premium', group: 'feature' },
    { cmd: 'menu-jpm', globalKey: 'menujpm', folder: 'broadcast', filter: 'jpm', title: 'Menu Jpm', emoji: '📢', desc: 'Broadcast & Push Kontak', group: 'feature' },
    { cmd: 'menu-join', globalKey: 'menujoin', folder: 'broadcast', filter: 'join', title: 'Menu Auto Join', emoji: '🚪', desc: 'Auto Join Grup Otomatis', group: 'feature' }
];

const EXCLUDED_FOLDERS = new Set(['menu']);
const PREMIUM_COMMANDS = new Set(['tempo', 'videy', 'asupan', 'bananaai', 'tofigure', 'toprompt']);
const JAGA_SET = new Set(['jagagrup', 'panelgrup', 'cekonoff', 'on', 'off', 'welcome', 'left', 'mutegrup', 'slowmode', 'setopen', 'setclose', 'settheme', 'rulesgrup', 'setrulesgrup', 'addbadword', 'delbadword', 'listbadword']);

function compareAlpha(a, b) {
    return String(a).localeCompare(String(b), 'en', { numeric: true, sensitivity: 'base' });
}

function uniqueSorted(list) {
    return [...new Set((list || []).filter(Boolean))].sort(compareAlpha);
}

function sanitizeKey(value) {
    return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function titleCase(value) {
    return String(value || '')
        .replace(/[-_]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .trim();
}

function matchesJaga(cmd) {
    return JAGA_SET.has(cmd) || cmd.startsWith('anti');
}

function matchesJpm(cmd) {
    return /jpm|swgc|push/.test(cmd);
}

function matchesJoin(cmd) {
    return /^(join|cekjoin|autojoin|stopjoin)$/.test(cmd);
}

function pluginActions(plugin) {
    if (Array.isArray(plugin?.aliasActions) && plugin.aliasActions.length) return plugin.aliasActions;
    return chunkCommands(plugin?.commands || []);
}

function collectFolderCommands() {
    const loader = getLoader();
    const plugins = typeof loader.getLoadedPlugins === 'function' ? loader.getLoadedPlugins() : [];
    const raw = new Map();
    for (const plugin of plugins) {
        const folder = String(plugin?.folder || plugin?.category || 'extras').toLowerCase();
        if (EXCLUDED_FOLDERS.has(folder)) continue;
        if (!raw.has(folder)) raw.set(folder, []);
        for (const action of pluginActions(plugin)) {
            if (action && action.canonical) raw.get(folder).push(action.canonical);
        }
    }
    const out = new Map();
    for (const [folder, commands] of raw) {
        const sorted = uniqueSorted(commands);
        if (sorted.length) out.set(folder, sorted);
    }
    return out;
}

function resolveCommands(def, folderCommands, allCommands) {
    if (def.all) return allCommands;
    if (def.premium) return allCommands.filter((c) => PREMIUM_COMMANDS.has(c));
    const base = folderCommands.get(def.folder) || [];
    if (def.filter === 'jaga') return base.filter(matchesJaga);
    if (def.filter === 'jpm') return base.filter(matchesJpm);
    if (def.filter === 'join') return base.filter(matchesJoin);
    return base;
}

function buildDefs(folderCommands) {
    const covered = new Set(MENU_DEFS.filter((d) => d.folder).map((d) => d.folder));
    const defs = MENU_DEFS.map((d) => ({ ...d }));
    for (const folder of [...folderCommands.keys()].sort(compareAlpha)) {
        if (covered.has(folder)) continue;
        defs.push({
            cmd: `menu ${folder}`,
            globalKey: `menu${sanitizeKey(folder)}`,
            folder,
            title: `Menu ${titleCase(folder)}`,
            emoji: '📁',
            desc: `Fitur kategori ${folder}`,
            group: 'feature',
            auto: true
        });
    }
    return defs;
}

function buildModel() {
    const folderCommands = collectFolderCommands();
    const allCommands = uniqueSorted([...folderCommands.values()].flat());
    const defs = buildDefs(folderCommands);
    const model = defs.map((def) => ({
        ...def,
        commands: uniqueSorted(resolveCommands(def, folderCommands, allCommands))
    }));
    return { model, folderCommands, allCommands };
}

function buildBlock(title, commands) {
    const sorted = uniqueSorted(commands);
    if (!sorted.length) return '';
    return `\`⌜ ${title} ⌟\`\n${sorted.map((cmd) => `> ◦ ${cmd}${PREMIUM_COMMANDS.has(cmd) ? ' 🅟' : ''}`).join('\n')}`;
}

function installGlobalMenus() {
    let model;
    try {
        ({ model } = buildModel());
    } catch (_) {
        return null;
    }

    const blocks = [];
    for (const def of model) {
        const text = buildBlock(def.title, def.commands);
        if (!text) continue;
        global[def.globalKey] = text;
        if (def.folder) global[`menu${sanitizeKey(def.folder)}`] = text;
        if (!def.all) blocks.push(text);
    }

    global.allmenu = blocks.join('\n\n');
    global.mainmenu = buildBlock('Daftar Menu', model.filter((d) => !d.all).map((d) => d.cmd));

    const ownerDef = model.find((d) => d.folder === 'owner');
    const groupDef = model.find((d) => d.folder === 'group');
    if (ownerDef) global.menugc = global[ownerDef.globalKey] || '';
    if (groupDef) global.menusewa = global[groupDef.globalKey] || '';

    global.__menuModel = model;
    return model;
}

// Called by the plugin loader after a successful hot-reload so the rendered menu tracks the
// freshly committed registry without a restart.
function refresh() {
    return installGlobalMenus();
}

function getCategories() {
    const { model } = buildModel();
    return model.map((def) => ({
        group: def.group,
        title: def.title,
        emoji: def.emoji,
        cmd: def.cmd,
        desc: def.desc
    }));
}

function getCategoryByInput(input) {
    const raw = String(input || '').trim().toLowerCase();
    if (!raw) return null;
    const { model } = buildModel();
    const key = sanitizeKey(raw);

    return model.find((d) => !d.all && d.cmd.toLowerCase() === raw)
        || model.find((d) => d.folder && d.folder.toLowerCase() === raw)
        || model.find((d) => !d.all && d.globalKey.toLowerCase() === raw)
        || model.find((d) => !d.all && d.title.toLowerCase().replace(/^menu\s+/, '') === raw)
        || model.find((d) => !d.all && (d.globalKey === `menu${key}` || sanitizeKey(d.folder) === key))
        || (key === 'all' || key === 'allmenu' || key === 'semua' ? model.find((d) => d.all) : null)
        || null;
}

function getCategoryText(input) {
    const def = getCategoryByInput(input);
    return def ? buildBlock(def.title, def.commands) : '';
}

function getAllMenuText() {
    if (global.allmenu) return global.allmenu;
    return installGlobalMenus();
}

function searchFeatures(query) {
    const q = String(query || '').trim().toLowerCase();
    const { model, allCommands } = buildModel();
    const folderOf = new Map();
    for (const def of model) {
        // Skip the "all menu" aggregate so each command resolves to its real category.
        if (def.all) continue;
        for (const cmd of def.commands) {
            if (!folderOf.has(cmd)) folderOf.set(cmd, def);
        }
    }
    return allCommands
        .filter((cmd) => !q || cmd.includes(q))
        .map((cmd) => {
            const def = folderOf.get(cmd);
            return { command: cmd, category: def ? def.title : 'All Menu', folder: def ? def.folder || '' : '' };
        });
}

module.exports = {
    MENU_DEFS,
    installGlobalMenus,
    refresh,
    getCategories,
    getCategoryByInput,
    getCategoryText,
    getAllMenuText,
    searchFeatures
};
