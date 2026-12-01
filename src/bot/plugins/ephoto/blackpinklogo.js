const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'blackpinklogo',
    category: 'ephoto',
    commands: ['blackpinklogo', 'buatfoto-blackpinklogo', 'ep-blaiogo'],
    commandAliases: { 'buatfoto-blackpinklogo': 'blackpinklogo', 'ep-blaiogo': 'blackpinklogo' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'blackpinklogo');
    }
};
