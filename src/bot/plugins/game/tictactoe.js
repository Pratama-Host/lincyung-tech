import __imp0 from '../../../services/games-extra.js';
const { handleTicTacToeCmd } = __imp0;

export default {
    name: 'tictactoe',
    category: 'game',
    commands: ['tictactoe', 'main-tictactoe', 'gm-ticatoe'],

    async execute(ctx) {
        const { masdo, m, text, usedPrefix } = ctx;

        await handleTicTacToeCmd(masdo, m, text, usedPrefix);
        return true;
    }
};
