import { runRichGame } from './_helper.js';

export default {
    name: 'tetris',
    category: 'richgame',
    commands: ['tetris', 'main-tetris', 'rg-tetris'],

    async execute(ctx) {
        return runRichGame(ctx, 'tetris');
    }
};
