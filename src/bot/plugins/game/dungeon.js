const { handleDungeonCmd } = require('../../../services/games-extra');

module.exports = {
    name: 'dungeon',
    category: 'game',
    commands: ['dungeon', 'raid', 'main-dungeon', 'gm-dungeon'],
    commandAliases: { 'main-dungeon': 'dungeon', 'gm-dungeon': 'dungeon' },

    async execute(ctx) {
        const { Dinz, m, args, usedPrefix } = ctx;

        await handleDungeonCmd(Dinz, m, args, usedPrefix);
        return true;
    }
};
