import { runRichGame } from './_helper.js';

export default {
    name: 'simon',
    category: 'richgame',
    commands: ['simon', 'main-simon', 'rg-simon'],

    async execute(ctx) {
        return runRichGame(ctx, 'simon');
    }
};
