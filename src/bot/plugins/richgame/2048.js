import { runRichGame } from './_helper.js';

export default {
    name: '2048',
    category: 'richgame',
    commands: ['2048', 'main-2048', 'rg-2048'],

    async execute(ctx) {
        return runRichGame(ctx, '2048');
    }
};
