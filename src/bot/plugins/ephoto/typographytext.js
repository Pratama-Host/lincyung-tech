const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'typographytext',
    category: 'ephoto',
    commands: ['typographytext', 'buatfoto-typographytext', 'ep-typpext'],
    commandAliases: { 'buatfoto-typographytext': 'typographytext', 'ep-typpext': 'typographytext' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'typographytext');
    }
};
