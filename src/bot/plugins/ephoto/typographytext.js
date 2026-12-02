import { runEphotoEffect } from './_helper.js';

export default {
    name: 'typographytext',
    category: 'ephoto',
    commands: ['typographytext', 'buatfoto-typographytext', 'ep-typpext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'typographytext');
    }
};
