const { runRichGame } = require('./_helper');

module.exports = {
    name: 'stack',
    category: 'richgame',
    commands: ['stack', 'tower', 'richtower', 'main-stack', 'rg-stack'],
    commandAliases: { 'main-stack': 'stack', 'rg-stack': 'stack' },

    async execute(ctx) {
        return runRichGame(ctx, 'stack');
    }
};
