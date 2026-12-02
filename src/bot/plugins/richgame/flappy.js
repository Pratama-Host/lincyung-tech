import { runRichGame } from './_helper.js';

export default {
    name: 'flappy',
    category: 'richgame',
    commands: ['flappy', 'main-flappy', 'rg-flappy'],

    async execute(ctx) {
        return runRichGame(ctx, 'flappy');
    }
};
