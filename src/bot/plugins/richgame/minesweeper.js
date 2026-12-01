const { runRichGame } = require('./_helper');

module.exports = {
    name: 'minesweeper',
    category: 'richgame',
    commands: ['minesweeper', 'main-minesweeper', 'rg-minwper'],

    async execute(ctx) {
        return runRichGame(ctx, 'minesweeper');
    }
};
