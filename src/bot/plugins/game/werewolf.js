import __imp0 from '../../../services/games-extra.js';
const { handleWerewolfCmd } = __imp0;

export default {
    name: 'werewolf',
    category: 'game',
    commands: ['werewolf', 'main-werewolf', 'gm-werwolf'],

    async execute(ctx) {
        const { masdo, m, args, isCreator, usedPrefix } = ctx;

        await handleWerewolfCmd(masdo, m, args, usedPrefix, isCreator);
        return true;
    }
};
