import __imp0 from './_helper.js';
const { runRichGame } = __imp0;

export default {
    name: 'simon',
    category: 'richgame',
    commands: ['simon', 'main-simon', 'rg-simon'],

    async execute(ctx) {
        return runRichGame(ctx, 'simon');
    }
};
