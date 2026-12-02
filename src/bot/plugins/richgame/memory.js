import { runRichGame } from './_helper.js';

export default {
    name: 'memory',
    category: 'richgame',
    commands: ['memory', 'main-memory', 'rg-memory'],

    async execute(ctx) {
        return runRichGame(ctx, 'memory');
    }
};
