const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'typographytext',
    category: 'ephoto',
    commands: ['typographytext', 'buatfoto-typographytext', 'ep-typpext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'typographytext');
    }
};
