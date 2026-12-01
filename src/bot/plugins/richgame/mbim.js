const { runRichGame } = require('./_helper');

module.exports = {
    name: 'mbim',
    category: 'richgame',
    commands: ['mbim', 'highway', 'carrace', 'balapan', 'main-mbim', 'rg-mbim'],
    commandAliases: { 'main-mbim': 'mbim', 'rg-mbim': 'mbim' },

    async execute(ctx) {
        return runRichGame(ctx, 'mbim');
    }
};
