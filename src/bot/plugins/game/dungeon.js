import { handleDungeonCmd } from '../../../services/games-extra.js';

export default {
    name: 'dungeon',
    category: 'game',
    commands: ['dungeon', 'main-dungeon', 'gm-dungeon'],

    async execute(ctx) {
        const { Dinz, m, args, usedPrefix } = ctx;

        await handleDungeonCmd(Dinz, m, args, usedPrefix);
        return true;
    }
};
