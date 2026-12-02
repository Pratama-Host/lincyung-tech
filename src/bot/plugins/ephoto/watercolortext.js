import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'watercolortext',
    category: 'ephoto',
    commands: ['watercolortext', 'buatfoto-watercolortext', 'ep-watlext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'watercolortext');
    }
};
