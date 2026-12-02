import { handleWerewolfCmd } from '../../../services/games-extra.js';

export default {
    name: 'werewolf',
    category: 'game',
    commands: ['werewolf', 'main-werewolf', 'gm-werwolf'],

    async execute(ctx) {
        const { Dinz, m, args, isCreator, usedPrefix } = ctx;

        await handleWerewolfCmd(Dinz, m, args, usedPrefix, isCreator);
        return true;
    }
};
