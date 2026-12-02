import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'writetext',
    category: 'ephoto',
    commands: ['writetext', 'buatfoto-writetext', 'ep-wrieext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'writetext');
    }
};
