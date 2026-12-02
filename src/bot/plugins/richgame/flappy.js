import __imp0 from './_helper.js';
const { runRichGame } = __imp0;

export default {
    name: 'flappy',
    category: 'richgame',
    commands: ['flappy', 'main-flappy', 'rg-flappy'],

    async execute(ctx) {
        return runRichGame(ctx, 'flappy');
    }
};
