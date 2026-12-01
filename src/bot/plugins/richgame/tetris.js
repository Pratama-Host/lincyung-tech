const { runRichGame } = require('./_helper');

module.exports = {
    name: 'tetris',
    category: 'richgame',
    commands: ['tetris', 'main-tetris', 'rg-tetris'],

    async execute(ctx) {
        return runRichGame(ctx, 'tetris');
    }
};
