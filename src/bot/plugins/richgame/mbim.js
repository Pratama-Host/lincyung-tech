import { runRichGame } from './_helper.js';

export default {
    name: 'mbim',
    category: 'richgame',
    commands: ['mbim', 'main-mbim', 'rg-mbim'],

    async execute(ctx) {
        return runRichGame(ctx, 'mbim');
    }
};
