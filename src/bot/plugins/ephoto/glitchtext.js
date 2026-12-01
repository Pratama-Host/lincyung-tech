const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'glitchtext',
    category: 'ephoto',
    commands: ['glitchtext', 'buatfoto-glitchtext', 'ep-glihext'],
    commandAliases: { 'buatfoto-glitchtext': 'glitchtext', 'ep-glihext': 'glitchtext' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'glitchtext');
    }
};
