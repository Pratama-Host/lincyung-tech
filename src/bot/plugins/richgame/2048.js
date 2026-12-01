const { runRichGame } = require('./_helper');

module.exports = {
    name: '2048',
    category: 'richgame',
    commands: ['2048', 'rich2048', 'game2048', 'main-2048', 'rg-2048'],
    commandAliases: { 'main-2048': '2048', 'rg-2048': '2048' },

    async execute(ctx) {
        return runRichGame(ctx, '2048');
    }
};
