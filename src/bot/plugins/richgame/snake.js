const { runRichGame } = require('./_helper');

module.exports = {
    name: 'snake',
    category: 'richgame',
    commands: ['snake', 'main-snake', 'rg-snake'],

    async execute(ctx) {
        return runRichGame(ctx, 'snake');
    }
};
