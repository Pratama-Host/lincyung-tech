import { handleSuitPvpCmd } from '../../../services/games-extra.js';

export default {
    name: 'suitpvp',
    category: 'game',
    commands: ['suitpvp', 'main-suitpvp', 'gm-suitpvp'],

    async execute(ctx) {
        const { Dinz, m, usedPrefix } = ctx;

        await handleSuitPvpCmd(Dinz, m, usedPrefix);
        return true;
    }
};
