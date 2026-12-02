import { runRichGame } from './_helper.js';

export default {
    name: 'stack',
    category: 'richgame',
    commands: ['stack', 'main-stack', 'rg-stack'],

    async execute(ctx) {
        return runRichGame(ctx, 'stack');
    }
};
