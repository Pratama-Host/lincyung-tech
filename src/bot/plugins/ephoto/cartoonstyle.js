const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'cartoonstyle',
    category: 'ephoto',
    commands: ['cartoonstyle', 'buatfoto-cartoonstyle', 'ep-carnyle'],
    commandAliases: { 'buatfoto-cartoonstyle': 'cartoonstyle', 'ep-carnyle': 'cartoonstyle' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'cartoonstyle');
    }
};
