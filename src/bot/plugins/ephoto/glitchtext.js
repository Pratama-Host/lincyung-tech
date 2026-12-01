const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'glitchtext',
    category: 'ephoto',
    commands: ['glitchtext', 'buatfoto-glitchtext', 'ep-glihext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'glitchtext');
    }
};
