const { runRichGame } = require('./_helper');

module.exports = {
    name: 'memory',
    category: 'richgame',
    commands: ['memory', 'main-memory', 'rg-memory'],

    async execute(ctx) {
        return runRichGame(ctx, 'memory');
    }
};
