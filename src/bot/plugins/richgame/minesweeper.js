import __imp0 from './_helper.js';
const { runRichGame } = __imp0;

export default {
    name: 'minesweeper',
    category: 'richgame',
    commands: ['minesweeper', 'main-minesweeper', 'rg-minwper'],

    async execute(ctx) {
        return runRichGame(ctx, 'minesweeper');
    }
};
