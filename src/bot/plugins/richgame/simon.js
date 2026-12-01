const { runRichGame } = require('./_helper');

module.exports = {
    name: 'simon',
    category: 'richgame',
    commands: ['simon', 'ingatwarna', 'richsimon', 'main-simon', 'rg-simon'],
    commandAliases: { 'main-simon': 'simon', 'rg-simon': 'simon' },

    async execute(ctx) {
        return runRichGame(ctx, 'simon');
    }
};
