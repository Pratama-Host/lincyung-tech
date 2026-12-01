const { runRichGame } = require('./_helper');

module.exports = {
    name: 'dino',
    category: 'richgame',
    commands: ['dino', 'runner', 'dinorich', 'main-dino', 'rg-dino'],
    commandAliases: { 'main-dino': 'dino', 'rg-dino': 'dino' },

    async execute(ctx) {
        return runRichGame(ctx, 'dino');
    }
};
