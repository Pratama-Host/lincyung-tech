import __imp0 from './_helper.js';
const { runRichGame } = __imp0;

export default {
    name: 'memory',
    category: 'richgame',
    commands: ['memory', 'main-memory', 'rg-memory'],

    async execute(ctx) {
        return runRichGame(ctx, 'memory');
    }
};
