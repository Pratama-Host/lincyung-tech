import __imp0 from './_helper.js';
const { runRichGame } = __imp0;

export default {
    name: 'wordle',
    category: 'richgame',
    commands: ['wordle', 'main-wordle', 'rg-wordle'],

    async execute(ctx) {
        return runRichGame(ctx, 'wordle');
    }
};
