const { runRichGame } = require('./_helper');

module.exports = {
    name: 'ttc',
    category: 'richgame',
    commands: ['ttc', 'ttcrich', 'main-ttc', 'rg-ttc'],
    commandAliases: { 'main-ttc': 'ttc', 'rg-ttc': 'ttc' },

    async execute(ctx) {
        return runRichGame(ctx, 'ttc');
    }
};
