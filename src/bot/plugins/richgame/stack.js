import __imp0 from './_helper.js';
const { runRichGame } = __imp0;

export default {
    name: 'stack',
    category: 'richgame',
    commands: ['stack', 'main-stack', 'rg-stack'],

    async execute(ctx) {
        return runRichGame(ctx, 'stack');
    }
};
