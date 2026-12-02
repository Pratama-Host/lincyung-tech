import { runRichGame } from './_helper.js';

export default {
    name: 'wordle',
    category: 'richgame',
    commands: ['wordle', 'main-wordle', 'rg-wordle'],

    async execute(ctx) {
        return runRichGame(ctx, 'wordle');
    }
};
