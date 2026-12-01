const { runRichGame } = require('./_helper');

module.exports = {
    name: 'ttc',
    category: 'richgame',
    commands: ['ttc', 'main-ttc', 'rg-ttc'],

    async execute(ctx) {
        return runRichGame(ctx, 'ttc');
    }
};
