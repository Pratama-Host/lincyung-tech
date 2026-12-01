const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'effectclouds',
    category: 'ephoto',
    commands: ['effectclouds', 'buatfoto-effectclouds', 'ep-effcuds'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'effectclouds');
    }
};
