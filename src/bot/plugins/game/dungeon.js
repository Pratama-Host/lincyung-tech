const { handleDungeonCmd } = require('../../../services/games-extra');

module.exports = {
    name: 'dungeon',
    category: 'game',
    commands: ['dungeon', 'main-dungeon', 'gm-dungeon'],

    async execute(ctx) {
        const { Dinz, m, args, usedPrefix } = ctx;

        await handleDungeonCmd(Dinz, m, args, usedPrefix);
        return true;
    }
};
