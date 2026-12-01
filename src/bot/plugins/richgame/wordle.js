const { runRichGame } = require('./_helper');

module.exports = {
    name: 'wordle',
    category: 'richgame',
    commands: ['wordle', 'main-wordle', 'rg-wordle'],

    async execute(ctx) {
        return runRichGame(ctx, 'wordle');
    }
};
