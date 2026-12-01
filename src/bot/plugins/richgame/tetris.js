const { runRichGame } = require('./_helper');

module.exports = {
    name: 'tetris',
    category: 'richgame',
    commands: ['tetris', 'block', 'richtetris', 'main-tetris', 'rg-tetris'],
    commandAliases: { 'main-tetris': 'tetris', 'rg-tetris': 'tetris' },

    async execute(ctx) {
        return runRichGame(ctx, 'tetris');
    }
};
