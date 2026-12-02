import __imp0 from '../../../services/games-extra.js';
const { handleWerewolfNightAction } = __imp0;

export default {
    name: 'werewolf-action',
    category: 'game',
    commands: ['wwkill', 'main-wwkill', 'gm-wwkill', 'wwsee', 'main-wwsee', 'gm-wwsee', 'wwprotect', 'main-wwprotect', 'gm-wwpoect', 'wwsorcerer', 'main-wwsorcerer', 'gm-wwscrer'],

    async execute(ctx) {
        const { masdo, m, command, args } = ctx;

        await handleWerewolfNightAction(masdo, m, command, args);
        return true;
    }
};
