const { handleTicTacToeCmd } = require('../../../services/games-extra');

module.exports = {
    name: 'tictactoe',
    category: 'game',
    commands: ['tictactoe', 'ttt', 'xo', 'main-tictactoe', 'gm-ticatoe'],
    commandAliases: { 'main-tictactoe': 'tictactoe', 'gm-ticatoe': 'tictactoe' },

    async execute(ctx) {
        const { Dinz, m, text, usedPrefix } = ctx;

        await handleTicTacToeCmd(Dinz, m, text, usedPrefix);
        return true;
    }
};
