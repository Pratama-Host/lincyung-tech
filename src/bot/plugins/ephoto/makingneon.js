const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'makingneon',
    category: 'ephoto',
    commands: ['makingneon', 'buatfoto-makingneon', 'ep-makgeon'],
    commandAliases: { 'buatfoto-makingneon': 'makingneon', 'ep-makgeon': 'makingneon' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'makingneon');
    }
};
