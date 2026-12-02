import __imp0 from './_helper.js';
const { runRichGame } = __imp0;

export default {
    name: 'connect4',
    category: 'richgame',
    commands: ['connect4', 'main-connect4', 'rg-conect4'],

    async execute(ctx) {
        return runRichGame(ctx, 'connect4');
    }
};
