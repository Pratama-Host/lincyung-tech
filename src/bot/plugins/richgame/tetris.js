import __imp0 from './_helper.js';
const { runRichGame } = __imp0;

export default {
    name: 'tetris',
    category: 'richgame',
    commands: ['tetris', 'main-tetris', 'rg-tetris'],

    async execute(ctx) {
        return runRichGame(ctx, 'tetris');
    }
};
