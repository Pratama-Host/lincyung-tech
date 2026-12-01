const { runRichGame } = require('./_helper');

module.exports = {
    name: 'stack',
    category: 'richgame',
    commands: ['stack', 'main-stack', 'rg-stack'],

    async execute(ctx) {
        return runRichGame(ctx, 'stack');
    }
};
