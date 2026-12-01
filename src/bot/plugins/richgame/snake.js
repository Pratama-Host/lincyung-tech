const { runRichGame } = require('./_helper');

module.exports = {
    name: 'snake',
    category: 'richgame',
    commands: ['snake', 'ular', 'richsnake', 'main-snake', 'rg-snake'],
    commandAliases: { 'main-snake': 'snake', 'rg-snake': 'snake' },

    async execute(ctx) {
        return runRichGame(ctx, 'snake');
    }
};
