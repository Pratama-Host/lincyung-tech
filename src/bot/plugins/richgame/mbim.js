const { runRichGame } = require('./_helper');

module.exports = {
    name: 'mbim',
    category: 'richgame',
    commands: ['mbim', 'main-mbim', 'rg-mbim'],

    async execute(ctx) {
        return runRichGame(ctx, 'mbim');
    }
};
