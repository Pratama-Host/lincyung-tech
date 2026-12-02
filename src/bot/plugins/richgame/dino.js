import { runRichGame } from './_helper.js';

export default {
    name: 'dino',
    category: 'richgame',
    commands: ['dino', 'main-dino', 'rg-dino'],

    async execute(ctx) {
        return runRichGame(ctx, 'dino');
    }
};
