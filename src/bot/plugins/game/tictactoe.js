import { handleTicTacToeCmd } from '../../../services/games-extra.js';

export default {
    name: 'tictactoe',
    category: 'game',
    commands: ['tictactoe', 'main-tictactoe', 'gm-ticatoe'],

    async execute(ctx) {
        const { Dinz, m, text, usedPrefix } = ctx;

        await handleTicTacToeCmd(Dinz, m, text, usedPrefix);
        return true;
    }
};
