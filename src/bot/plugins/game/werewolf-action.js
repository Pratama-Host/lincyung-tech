const { handleWerewolfNightAction } = require('../../../services/games-extra');

module.exports = {
    name: 'werewolf-action',
    category: 'game',
    commands: ['wwkill', 'wwsee', 'wwprotect', 'wwsorcerer', 'main-wwkill', 'gm-wwkill', 'main-wwsee', 'gm-wwsee', 'main-wwprotect', 'gm-wwpoect', 'main-wwsorcerer', 'gm-wwscrer'],
    commandAliases: { 'main-wwkill': 'wwkill', 'gm-wwkill': 'wwkill', 'main-wwsee': 'wwsee', 'gm-wwsee': 'wwsee', 'main-wwprotect': 'wwprotect', 'gm-wwpoect': 'wwprotect', 'main-wwsorcerer': 'wwsorcerer', 'gm-wwscrer': 'wwsorcerer' },

    async execute(ctx) {
        const { Dinz, m, command, args } = ctx;

        await handleWerewolfNightAction(Dinz, m, command, args);
        return true;
    }
};
