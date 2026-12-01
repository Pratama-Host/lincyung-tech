const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: '1917style',
    category: 'ephoto',
    commands: ['1917style', 'buatfoto-1917style', 'ep-191syle'],
    commandAliases: { 'buatfoto-1917style': '1917style', 'ep-191syle': '1917style' },

    async execute(ctx) {
        return runEphotoEffect(ctx, '1917style');
    }
};
