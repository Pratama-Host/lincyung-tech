const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'makingneon',
    category: 'ephoto',
    commands: ['makingneon', 'buatfoto-makingneon', 'ep-makgeon'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'makingneon');
    }
};
