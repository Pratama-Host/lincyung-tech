import __imp0 from './_helper.js';
const { runRichGame } = __imp0;

export default {
    name: 'dino',
    category: 'richgame',
    commands: ['dino', 'main-dino', 'rg-dino'],

    async execute(ctx) {
        return runRichGame(ctx, 'dino');
    }
};
