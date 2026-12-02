import __imp0 from '../../../services/games-extra.js';
const { handleDungeonCmd } = __imp0;

export default {
    name: 'dungeon',
    category: 'game',
    commands: ['dungeon', 'main-dungeon', 'gm-dungeon'],

    async execute(ctx) {
        const { masdo, m, args, usedPrefix } = ctx;

        await handleDungeonCmd(masdo, m, args, usedPrefix);
        return true;
    }
};
