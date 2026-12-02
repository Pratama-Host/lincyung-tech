import { runEphotoEffect } from './_helper.js';

export default {
    name: 'watercolortext',
    category: 'ephoto',
    commands: ['watercolortext', 'buatfoto-watercolortext', 'ep-watlext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'watercolortext');
    }
};
