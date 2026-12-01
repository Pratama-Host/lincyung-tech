const { handleWerewolfNightAction } = require('../../../services/games-extra');

module.exports = {
    name: 'werewolf-action',
    category: 'game',
    commands: ['wwkill', 'main-wwkill', 'gm-wwkill', 'wwsee', 'main-wwsee', 'gm-wwsee', 'wwprotect', 'main-wwprotect', 'gm-wwpoect', 'wwsorcerer', 'main-wwsorcerer', 'gm-wwscrer'],

    async execute(ctx) {
        const { Dinz, m, command, args } = ctx;

        await handleWerewolfNightAction(Dinz, m, command, args);
        return true;
    }
};
