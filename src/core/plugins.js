import { fileURLToPath as __f2p } from 'url';
const __filename = __f2p(import.meta.url);
const __dirname = __filename.replace(/[\/][^\/]*$/, '');
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import Module from 'module';
import chalk from 'chalk';
import __imp0 from '../utils/plugin-registry.js';
const { buildPluginRegistry } = __imp0;
import __imp1 from '../utils/command-aliases.js';
const { chunkCommands } = __imp1;
import __imp2 from '../utils/plugin-inspector.js';
const { inspectPluginDefinition, validatePluginSet, shouldCommitPluginSnapshot } = __imp2;

const PLUGINS_DIR = path.join(__dirname, '..', 'bot', 'plugins');
const PACKAGE_JSON = (() => {
    try { return require('../../package.json'); } catch (_) { return {}; }
})();

const PLUGIN_PRIORITY = [
    'menu',
    'call',
    'inspector',
    'richgame',
    'downloader',
    'search',
    'ai',
    'maker',
    'ephoto',
    'audio',
    'tools',
    'stalk',
    'islami',
    'sticker',
    'primbon',
    'clan',
    'game',
    'group',
    'group-extra',
    'setup',
    'owner',
    'broadcast',
    'am',
    'extras',
    'utility'
];

const ALLOWED_DUPLICATES = new Map();

const RESERVED_COMMANDS = new Set([
    'menu', 'allmenu', 'self', 'public',
    'togglefitur', 'offfitur', 'onfitur', 'disablefitur', 'enablefitur', 'listoff',
    'reloadplugin', 'reloadfitur', 'reloadplugins',
    'addplugin', 'addfitur', 'addcase', 'getplugin', 'getfitur', 'getcase',
    'delplugin', 'delfitur', 'delcase', 'listplugin', 'listfitur', 'listcase'
]);

let loadedPlugins = [];
let commandMap = new Map();
let activeAliasMap = new Map();
let activeResolveMap = new Map();
let validCommands = [];
let validCommandsSet = new Set();
let activeWatchers = [];
let reloadTimer = null;
let hasLoadedSnapshot = false;
let lastLoadDiagnostics = { success: true, committed: false, errors: [], warnings: [] };

function getCategoryFromFile(filePath) {
    const rel = path.relative(PLUGINS_DIR, filePath).replace(/\\/g, '/');
    if (rel.includes('/')) return rel.split('/')[0].toLowerCase();
    return path.basename(filePath, '.js').toLowerCase();
}

function walkPluginDir(dir, includeHelpers = false) {
    if (!fs.existsSync(dir)) return [];
    const results = [];
    let entries = [];
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch (_) { return []; }
    for (const entry of entries) {
        if (entry.name.startsWith('.')) continue;
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            if (!includeHelpers && entry.name.startsWith('_')) continue;
            results.push(...walkPluginDir(fullPath, includeHelpers));
        } else if (entry.isFile() && entry.name.endsWith('.js')) {
            if (!includeHelpers && entry.name.startsWith('_')) continue;
            results.push(fullPath);
        }
    }
    return results;
}

function getPluginFiles() {
    const files = walkPluginDir(PLUGINS_DIR, false);
    return files.sort((a, b) => {
        const catA = getCategoryFromFile(a);
        const catB = getCategoryFromFile(b);
        const idxA = PLUGIN_PRIORITY.indexOf(catA);
        const idxB = PLUGIN_PRIORITY.indexOf(catB);
        if (idxA !== -1 && idxB !== -1 && idxA !== idxB) return idxA - idxB;
        if (idxA !== -1 && idxB === -1) return -1;
        if (idxA === -1 && idxB !== -1) return 1;
        const relA = path.relative(PLUGINS_DIR, a).replace(/\\/g, '/');
        const relB = path.relative(PLUGINS_DIR, b).replace(/\\/g, '/');
        return relA.localeCompare(relB);
    });
}

function clearHelperCache() {
    const allJs = walkPluginDir(PLUGINS_DIR, true);
    for (const filePath of allJs) {
        if (path.basename(filePath).startsWith('_')) {
            try { delete require.cache[require.resolve(filePath)]; } catch (_) {}
        }
    }
}

function toRelativeName(filePath) {
    return path.relative(PLUGINS_DIR, filePath).replace(/\\/g, '/');
}

function getUnexpectedConflicts(plugins) {
    const registry = buildPluginRegistry(plugins, []);
    return registry.conflicts.filter((conflict) => {
        const allowed = ALLOWED_DUPLICATES.get(conflict.command);
        if (!allowed) return true;
        const owners = new Set(conflict.owners);
        return owners.size !== allowed.size || [...allowed].some((owner) => !owners.has(owner));
    });
}

function conflictSignature(conflict) {
    return `${conflict.command}|${[...conflict.owners].sort().join('|')}`;
}

function contractIssueSignature(issue) {
    if (issue.type === 'duplicate-plugin-id') {
        return `duplicate-plugin-id|${issue.id}|${[...(issue.files || [])].sort().join('|')}`;
    }
    return `${issue.type}|${issue.command || ''}|${[...(issue.files || [])].sort().join('|')}`;
}

function loadAllPlugins(silent = false) {
    clearHelperCache();

    const files = getPluginFiles();
    const nextPlugins = [];
    const nextMap = new Map();
    const nextAliasMap = new Map();
    const nextResolveMap = new Map();
    const nextCmdSet = new Set();
    const categorySet = new Set();
    const loadErrors = [];
    const warnings = [];

    for (const filePath of files) {
        const relName = toRelativeName(filePath);
        const folderCat = getCategoryFromFile(filePath);
        let source = '';
        try {
            source = fs.readFileSync(filePath, 'utf8');
            // Compile without executing to surface syntax errors with a plugin-specific file name.
            new vm.Script(Module.wrap(source), { filename: filePath });
            delete require.cache[require.resolve(filePath)];
            const plugin = require(filePath);
            const analysis = inspectPluginDefinition(plugin, {
                source,
                filePath,
                fileName: relName,
                folder: folderCat,
                packageJson: PACKAGE_JSON
            });
            if (!analysis.ok) {
                loadErrors.push({ file: relName, error: analysis.errors.join(' ') || 'Kontrak plugin tidak valid.' });
                continue;
            }

            const entry = {
                id: analysis.id,
                name: analysis.name,
                category: analysis.category,
                folder: folderCat,
                fileName: relName,
                filePath,
                commands: analysis.commands || [],
                aliasActions: chunkCommands(analysis.commands),
                commandSource: analysis.commandSource,
                registrationStatus: analysis.registrationStatus,
                features: analysis.features,
                dependencies: analysis.dependencies,
                warnings: analysis.warnings,
                manifest: analysis.manifest,
                execute: plugin.execute
            };

            // Feature files already carry their standardized triples (canonical + Indonesian alias +
            // abbreviation, three names per logical action). The loader therefore registers exactly
            // what each file declares: every name is dispatchable, and each alias resolves back to
            // its action's canonical command. Nothing is re-derived here — the file is the source of
            // truth (`chunkCommands` only regroups the declared names into actions).
            nextPlugins.push(entry);
            categorySet.add(folderCat);
            for (const command of entry.commands) {
                nextCmdSet.add(command);
                if (!nextMap.has(command)) nextMap.set(command, []);
                nextMap.get(command).push(entry);
            }
            for (const action of entry.aliasActions) {
                for (const alias of action.aliases) {
                    nextAliasMap.set(`${relName}:${alias}`, action.canonical);
                    nextResolveMap.set(alias, action.canonical);
                }
            }
            for (const warning of analysis.warnings) warnings.push({ file: relName, warning });
        } catch (error) {
            loadErrors.push({ file: relName, error: error?.message || String(error) });
        }
    }

    const contractIssues = validatePluginSet(nextPlugins, { allowedDuplicates: ALLOWED_DUPLICATES });
    const previousUnexpected = new Set(getUnexpectedConflicts(loadedPlugins).map(conflictSignature));
    const nextUnexpected = getUnexpectedConflicts(nextPlugins);
    const introducedConflicts = nextUnexpected.filter((conflict) => !previousUnexpected.has(conflictSignature(conflict)));
    const previousContractIssues = new Set(validatePluginSet(loadedPlugins, { allowedDuplicates: ALLOWED_DUPLICATES }).map(contractIssueSignature));
    for (const issue of contractIssues) {
        const description = issue.type === 'duplicate-plugin-id'
            ? `ID plugin duplikat: ${issue.id}`
            : `Command ${issue.command} dimiliki lebih dari satu plugin: ${issue.files.join(', ')}`;
        warnings.push({ file: issue.files?.join(', ') || '<registry>', warning: description });
        if (!previousContractIssues.has(contractIssueSignature(issue))) {
            loadErrors.push({ file: '<registry>', error: description });
        }
    }
    for (const conflict of introducedConflicts) {
        loadErrors.push({
            file: '<registry>',
            error: `Konflik command baru ditolak: ${conflict.command} (${conflict.owners.join(', ')}).`
        });
    }

    const isInitialLoad = !hasLoadedSnapshot;
    const canCommit = shouldCommitPluginSnapshot(hasLoadedSnapshot, loadErrors);
    if (canCommit) {
        loadedPlugins = nextPlugins;
        commandMap = nextMap;
        activeAliasMap = nextAliasMap;
        activeResolveMap = nextResolveMap;
        validCommandsSet = nextCmdSet;
        validCommands = [...nextCmdSet].sort();
        hasLoadedSnapshot = true;
    } else {
        warnings.push({ file: '<registry>', warning: 'Reload dibatalkan; registry terakhir yang berhasil tetap digunakan.' });
    }

    lastLoadDiagnostics = {
        success: loadErrors.length === 0,
        committed: canCommit,
        initialLoad: isInitialLoad,
        candidatePluginCount: nextPlugins.length,
        activePluginCount: loadedPlugins.length,
        candidateCommandCount: nextCmdSet.size,
        activeCommandCount: validCommands.length,
        errors: loadErrors,
        warnings
    };

    if (!silent) {
        if (loadErrors.length && !canCommit) {
            console.error(chalk.red(`[Plugins] Reload dibatalkan (${loadErrors.length} masalah); ${loadedPlugins.length} plugin dari registry terakhir tetap aktif.`));
        } else {
            const suffix = loadErrors.length ? `; ${loadErrors.length} masalah saat startup` : '';
            console.log(chalk.cyan(`[Plugins] ${loadedPlugins.length} plugin dari ${categorySet.size} kategori (${validCommands.length} command)${suffix}`));
        }
    }

    installWatchers(true);
    if (canCommit) notifyMenuRefresh();
    return {
        plugins: loadedPlugins,
        validCommands,
        categories: [...new Set(loadedPlugins.map((plugin) => plugin.folder))].sort(),
        errors: loadErrors,
        warnings,
        success: loadErrors.length === 0,
        committed: canCommit,
        diagnostics: lastLoadDiagnostics
    };
}

function validatePluginCandidate(plugin, options = {}) {
    const analysis = inspectPluginDefinition(plugin, {
        ...options,
        packageJson: options.packageJson || PACKAGE_JSON,
        requireCommands: true
    });
    const errors = [...analysis.errors];
    const targetFile = String(options.fileName || '').replace(/\\/g, '/').toLowerCase();
    const duplicateId = loadedPlugins.find((entry) => entry.id === analysis.id && String(entry.fileName).toLowerCase() !== targetFile);
    if (duplicateId) errors.push(`ID plugin ${analysis.id} sudah dipakai oleh ${duplicateId.fileName}.`);
    for (const command of analysis.commands) {
        if (RESERVED_COMMANDS.has(command)) errors.push(`Command inti .${command} tidak boleh ditimpa plugin baru.`);
        const owners = loadedPlugins.filter((entry) => {
            if (String(entry.fileName || '').toLowerCase() === targetFile) return false;
            const owned = Array.isArray(entry.commands) ? entry.commands : [];
            return owned.includes(command);
        });
        if (owners.length) errors.push(`Command .${command} sudah dimiliki ${owners.map((entry) => entry.fileName).join(', ')}.`);
    }
    return { ...analysis, ok: errors.length === 0, errors };
}

function collectWatchDirs(dir) {
    if (!fs.existsSync(dir)) return [];
    const dirs = [dir];
    try {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            if (entry.isDirectory() && !entry.name.startsWith('.')) {
                dirs.push(...collectWatchDirs(path.join(dir, entry.name)));
            }
        }
    } catch (_) {}
    return dirs;
}

// Rebuild the dynamic menu after the registry commits. Lazy require avoids a cycle: the menu
// module reads back from this loader, so it must not be required at load time.
function notifyMenuRefresh() {
    try {
        const registry = require('../services/menu-registry');
        if (registry && typeof registry.refresh === 'function') registry.refresh();
    } catch (error) {
        console.error(chalk.yellow('[Plugins] Menu refresh gagal:'), error?.message || error);
    }
}

function scheduleReload(changedLabel) {
    if (reloadTimer) clearTimeout(reloadTimer);
    reloadTimer = setTimeout(() => {
        reloadTimer = null;
        console.log(chalk.blue('[Plugins] Reload:'), changedLabel);
        const result = loadAllPlugins(true);
        if (!result.success) {
            console.error(chalk.red(`[Plugins] Perubahan ${changedLabel} tidak diterapkan; registry terakhir dipertahankan.`));
            for (const issue of result.errors.slice(0, 5)) {
                console.error(chalk.red(`[Plugins] ${issue.file}: ${issue.error}`));
            }
        }
    }, 300);
    if (reloadTimer.unref) reloadTimer.unref();
}

const watchedDirSet = new Set();
function installWatchers(scanNew = false) {
    if (activeWatchers.length > 0 && !scanNew) return;
    const dirs = collectWatchDirs(PLUGINS_DIR);
    for (const dir of dirs) {
        if (watchedDirSet.has(dir)) continue;
        try {
            const watcher = fs.watch(dir, (eventType, filename) => {
                if (!filename || !String(filename).endsWith('.js')) return;
                const relDir = path.relative(PLUGINS_DIR, dir).replace(/\\/g, '/');
                const label = relDir ? `${relDir}/${filename}` : String(filename);
                scheduleReload(label);
            });
            if (watcher && typeof watcher.unref === 'function') watcher.unref();
            watcher.on('error', () => {});
            activeWatchers.push(watcher);
            watchedDirSet.add(dir);
        } catch (_) {}
    }
}

async function dispatch(command, ctx) {
    const candidates = commandMap.get(String(command || '').toLowerCase());
    if (!candidates || candidates.length === 0) return false;
    for (const plugin of candidates) {
        const inputCommand = String(command || '').toLowerCase();
        const canonicalCommand = activeAliasMap.get(`${plugin.fileName}:${inputCommand}`) || inputCommand;
        const dispatchContext = canonicalCommand === String(ctx?.command || '').toLowerCase()
            ? ctx
            : { ...ctx, command: canonicalCommand, originalCommand: inputCommand };
        const handled = await plugin.execute(dispatchContext);
        if (handled !== false) return true;
    }
    return false;
}

function getValidCommands() {
    if (!hasLoadedSnapshot) loadAllPlugins(true);
    return validCommands;
}

function resolveCommandAlias(command) {
    if (!hasLoadedSnapshot) loadAllPlugins(true);
    const name = String(command || '').toLowerCase();
    return activeResolveMap.get(name) || name;
}

function getValidCommandsSet() {
    if (!hasLoadedSnapshot) loadAllPlugins(true);
    return validCommandsSet;
}

function getLoadedPlugins() {
    if (!hasLoadedSnapshot) loadAllPlugins(true);
    return loadedPlugins;
}

function getPluginRegistry(disabledCommands = []) {
    return buildPluginRegistry(getLoadedPlugins(), disabledCommands);
}

function getPluginDiagnostics() {
    return lastLoadDiagnostics;
}

loadAllPlugins(true);

export default {
    PLUGINS_DIR,
    PLUGIN_PRIORITY,
    RESERVED_COMMANDS,
    getPluginFiles,
    loadAllPlugins,
    dispatch,
    getValidCommands,
    resolveCommandAlias,
    getValidCommandsSet,
    getLoadedPlugins,
    getPluginRegistry,
    getPluginDiagnostics,
    validatePluginCandidate
};
