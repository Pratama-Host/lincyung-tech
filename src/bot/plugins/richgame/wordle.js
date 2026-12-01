const { runRichGame } = require('./_helper');

module.exports = {
    name: 'wordle',
    category: 'richgame',
    commands: ['wordle', 'katla', 'richwordle', 'main-wordle', 'rg-wordle'],
    commandAliases: { 'main-wordle': 'wordle', 'rg-wordle': 'wordle' },

    async execute(ctx) {
        return runRichGame(ctx, 'wordle');
    }
};
