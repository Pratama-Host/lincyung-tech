const { runRichGame } = require('./_helper');

module.exports = {
    name: 'dino',
    category: 'richgame',
    commands: ['dino', 'main-dino', 'rg-dino'],

    async execute(ctx) {
        return runRichGame(ctx, 'dino');
    }
};
