const { runRichGame } = require('./_helper');

module.exports = {
    name: 'plane',
    category: 'richgame',
    commands: ['plane', 'main-plane', 'rg-plane'],

    async execute(ctx) {
        return runRichGame(ctx, 'plane');
    }
};
