const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'lighteffects',
    category: 'ephoto',
    commands: ['lighteffects', 'buatfoto-lighteffects', 'ep-ligfcts'],
    commandAliases: { 'buatfoto-lighteffects': 'lighteffects', 'ep-ligfcts': 'lighteffects' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'lighteffects');
    }
};
