const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'blackpinkstyle',
    category: 'ephoto',
    commands: ['blackpinkstyle', 'buatfoto-blackpinkstyle', 'ep-blanyle'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'blackpinkstyle');
    }
};
