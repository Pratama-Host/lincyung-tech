const { runRichGame } = require('./_helper');

module.exports = {
    name: 'breakout',
    category: 'richgame',
    commands: ['breakout', 'main-breakout', 'rg-brekout'],

    async execute(ctx) {
        return runRichGame(ctx, 'breakout');
    }
};
