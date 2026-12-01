const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'effectclouds',
    category: 'ephoto',
    commands: ['effectclouds', 'buatfoto-effectclouds', 'ep-effcuds'],
    commandAliases: { 'buatfoto-effectclouds': 'effectclouds', 'ep-effcuds': 'effectclouds' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'effectclouds');
    }
};
