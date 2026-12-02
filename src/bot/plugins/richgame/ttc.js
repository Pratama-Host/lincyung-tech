import __imp0 from './_helper.js';
const { runRichGame } = __imp0;

export default {
    name: 'ttc',
    category: 'richgame',
    commands: ['ttc', 'main-ttc', 'rg-ttc'],

    async execute(ctx) {
        return runRichGame(ctx, 'ttc');
    }
};
