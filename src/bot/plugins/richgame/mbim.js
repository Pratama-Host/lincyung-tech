import __imp0 from './_helper.js';
const { runRichGame } = __imp0;

export default {
    name: 'mbim',
    category: 'richgame',
    commands: ['mbim', 'main-mbim', 'rg-mbim'],

    async execute(ctx) {
        return runRichGame(ctx, 'mbim');
    }
};
