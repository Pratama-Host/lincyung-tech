import { runRichGame } from './_helper.js';

export default {
    name: 'minesweeper',
    category: 'richgame',
    commands: ['minesweeper', 'main-minesweeper', 'rg-minwper'],

    async execute(ctx) {
        return runRichGame(ctx, 'minesweeper');
    }
};
