const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'luxurygold',
    category: 'ephoto',
    commands: ['luxurygold', 'buatfoto-luxurygold', 'ep-luxyold'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'luxurygold');
    }
};
