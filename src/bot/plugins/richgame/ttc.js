import { runRichGame } from './_helper.js';

export default {
    name: 'ttc',
    category: 'richgame',
    commands: ['ttc', 'main-ttc', 'rg-ttc'],

    async execute(ctx) {
        return runRichGame(ctx, 'ttc');
    }
};
