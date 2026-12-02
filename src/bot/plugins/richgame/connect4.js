import { runRichGame } from './_helper.js';

export default {
    name: 'connect4',
    category: 'richgame',
    commands: ['connect4', 'main-connect4', 'rg-conect4'],

    async execute(ctx) {
        return runRichGame(ctx, 'connect4');
    }
};
