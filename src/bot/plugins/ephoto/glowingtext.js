const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'glowingtext',
    category: 'ephoto',
    commands: ['glowingtext', 'buatfoto-glowingtext', 'ep-glonext'],
    commandAliases: { 'buatfoto-glowingtext': 'glowingtext', 'ep-glonext': 'glowingtext' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'glowingtext');
    }
};
