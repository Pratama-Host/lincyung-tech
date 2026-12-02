import { runRichGame } from './_helper.js';

export default {
    name: 'snake',
    category: 'richgame',
    commands: ['snake', 'main-snake', 'rg-snake'],

    async execute(ctx) {
        return runRichGame(ctx, 'snake');
    }
};
