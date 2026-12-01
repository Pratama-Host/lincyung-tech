const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'gradienttext',
    category: 'ephoto',
    commands: ['gradienttext', 'buatfoto-gradienttext', 'ep-granext'],
    commandAliases: { 'buatfoto-gradienttext': 'gradienttext', 'ep-granext': 'gradienttext' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'gradienttext');
    }
};
