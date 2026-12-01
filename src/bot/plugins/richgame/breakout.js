const { runRichGame } = require('./_helper');

module.exports = {
    name: 'breakout',
    category: 'richgame',
    commands: ['breakout', 'brick', 'arkanoid', 'richbrick', 'main-breakout', 'rg-brekout'],
    commandAliases: { 'main-breakout': 'breakout', 'rg-brekout': 'breakout' },

    async execute(ctx) {
        return runRichGame(ctx, 'breakout');
    }
};
