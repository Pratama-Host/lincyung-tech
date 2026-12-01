const { runRichGame } = require('./_helper');

module.exports = {
    name: 'simon',
    category: 'richgame',
    commands: ['simon', 'main-simon', 'rg-simon'],

    async execute(ctx) {
        return runRichGame(ctx, 'simon');
    }
};
