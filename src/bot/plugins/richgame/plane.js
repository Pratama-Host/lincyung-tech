import __imp0 from './_helper.js';
const { runRichGame } = __imp0;

export default {
    name: 'plane',
    category: 'richgame',
    commands: ['plane', 'main-plane', 'rg-plane'],

    async execute(ctx) {
        return runRichGame(ctx, 'plane');
    }
};
