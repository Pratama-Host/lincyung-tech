const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'sandsummer',
    category: 'ephoto',
    commands: ['sandsummer', 'buatfoto-sandsummer', 'ep-sanumer'],
    commandAliases: { 'buatfoto-sandsummer': 'sandsummer', 'ep-sanumer': 'sandsummer' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'sandsummer');
    }
};
