const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'galaxystyle',
    category: 'ephoto',
    commands: ['galaxystyle', 'buatfoto-galaxystyle', 'ep-galyyle'],
    commandAliases: { 'buatfoto-galaxystyle': 'galaxystyle', 'ep-galyyle': 'galaxystyle' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'galaxystyle');
    }
};
