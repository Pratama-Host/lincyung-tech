const { runRichGame } = require('./_helper');

module.exports = {
    name: 'minesweeper',
    category: 'richgame',
    commands: ['minesweeper', 'mine', 'bom', 'richmine', 'main-minesweeper', 'rg-minwper'],
    commandAliases: { 'main-minesweeper': 'minesweeper', 'rg-minwper': 'minesweeper' },

    async execute(ctx) {
        return runRichGame(ctx, 'minesweeper');
    }
};
