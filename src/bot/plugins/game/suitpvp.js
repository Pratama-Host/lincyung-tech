const { handleSuitPvpCmd } = require('../../../services/games-extra');

module.exports = {
    name: 'suitpvp',
    category: 'game',
    commands: ['suitpvp', 'suit', 'janken', 'main-suitpvp', 'gm-suitpvp'],
    commandAliases: { 'main-suitpvp': 'suitpvp', 'gm-suitpvp': 'suitpvp' },

    async execute(ctx) {
        const { Dinz, m, usedPrefix } = ctx;

        await handleSuitPvpCmd(Dinz, m, usedPrefix);
        return true;
    }
};
