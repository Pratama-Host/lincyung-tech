const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'lighteffects',
    category: 'ephoto',
    commands: ['lighteffects', 'buatfoto-lighteffects', 'ep-ligfcts'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'lighteffects');
    }
};
