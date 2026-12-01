const { runRichGame } = require('./_helper');

module.exports = {
    name: 'plane',
    category: 'richgame',
    commands: ['plane', 'spacerush', 'pesawat', 'main-plane', 'rg-plane'],
    commandAliases: { 'main-plane': 'plane', 'rg-plane': 'plane' },

    async execute(ctx) {
        return runRichGame(ctx, 'plane');
    }
};
