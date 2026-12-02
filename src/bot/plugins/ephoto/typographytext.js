import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'typographytext',
    category: 'ephoto',
    commands: ['typographytext', 'buatfoto-typographytext', 'ep-typpext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'typographytext');
    }
};
