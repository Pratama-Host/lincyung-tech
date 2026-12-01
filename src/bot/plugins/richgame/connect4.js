const { runRichGame } = require('./_helper');

module.exports = {
    name: 'connect4',
    category: 'richgame',
    commands: ['connect4', 'empatbaris', 'richc4', 'main-connect4', 'rg-conect4'],
    commandAliases: { 'main-connect4': 'connect4', 'rg-conect4': 'connect4' },

    async execute(ctx) {
        return runRichGame(ctx, 'connect4');
    }
};
