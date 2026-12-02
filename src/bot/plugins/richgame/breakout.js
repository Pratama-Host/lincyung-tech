import { runRichGame } from './_helper.js';

export default {
    name: 'breakout',
    category: 'richgame',
    commands: ['breakout', 'main-breakout', 'rg-brekout'],

    async execute(ctx) {
        return runRichGame(ctx, 'breakout');
    }
};
