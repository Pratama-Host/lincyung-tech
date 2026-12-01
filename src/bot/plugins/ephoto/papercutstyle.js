const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'papercutstyle',
    category: 'ephoto',
    commands: ['papercutstyle', 'buatfoto-papercutstyle', 'ep-papuyle'],
    commandAliases: { 'buatfoto-papercutstyle': 'papercutstyle', 'ep-papuyle': 'papercutstyle' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'papercutstyle');
    }
};
