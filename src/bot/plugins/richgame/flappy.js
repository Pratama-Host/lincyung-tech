const { runRichGame } = require('./_helper');

module.exports = {
    name: 'flappy',
    category: 'richgame',
    commands: ['flappy', 'main-flappy', 'rg-flappy'],

    async execute(ctx) {
        return runRichGame(ctx, 'flappy');
    }
};
