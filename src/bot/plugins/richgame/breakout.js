import __imp0 from './_helper.js';
const { runRichGame } = __imp0;

export default {
    name: 'breakout',
    category: 'richgame',
    commands: ['breakout', 'main-breakout', 'rg-brekout'],

    async execute(ctx) {
        return runRichGame(ctx, 'breakout');
    }
};
