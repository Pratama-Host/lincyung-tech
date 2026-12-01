const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'gradienttext',
    category: 'ephoto',
    commands: ['gradienttext', 'buatfoto-gradienttext', 'ep-granext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'gradienttext');
    }
};
