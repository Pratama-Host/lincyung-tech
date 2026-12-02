import { runRichGame } from './_helper.js';

export default {
    name: 'plane',
    category: 'richgame',
    commands: ['plane', 'main-plane', 'rg-plane'],

    async execute(ctx) {
        return runRichGame(ctx, 'plane');
    }
};
