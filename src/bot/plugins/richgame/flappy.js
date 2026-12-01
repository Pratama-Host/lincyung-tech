const { runRichGame } = require('./_helper');

module.exports = {
    name: 'flappy',
    category: 'richgame',
    commands: ['flappy', 'flappybird', 'flybird', 'bird', 'main-flappy', 'rg-flappy'],
    commandAliases: { 'main-flappy': 'flappy', 'rg-flappy': 'flappy' },

    async execute(ctx) {
        return runRichGame(ctx, 'flappy');
    }
};
