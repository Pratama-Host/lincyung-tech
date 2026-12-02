import __imp0 from '../../../services/games-extra.js';
const { handleSuitPvpCmd } = __imp0;

export default {
    name: 'suitpvp',
    category: 'game',
    commands: ['suitpvp', 'main-suitpvp', 'gm-suitpvp'],

    async execute(ctx) {
        const { masdo, m, usedPrefix } = ctx;

        await handleSuitPvpCmd(masdo, m, usedPrefix);
        return true;
    }
};
