import __imp0 from './_helper.js';
const { runRichGame } = __imp0;

export default {
    name: 'snake',
    category: 'richgame',
    commands: ['snake', 'main-snake', 'rg-snake'],

    async execute(ctx) {
        return runRichGame(ctx, 'snake');
    }
};
