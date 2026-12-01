const { runRichGame } = require('./_helper');

module.exports = {
    name: 'memory',
    category: 'richgame',
    commands: ['memory', 'memori', 'matchcard', 'richmemory', 'main-memory', 'rg-memory'],
    commandAliases: { 'main-memory': 'memory', 'rg-memory': 'memory' },

    async execute(ctx) {
        return runRichGame(ctx, 'memory');
    }
};
