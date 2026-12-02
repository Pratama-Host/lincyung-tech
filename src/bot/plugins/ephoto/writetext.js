import { runEphotoEffect } from './_helper.js';

export default {
    name: 'writetext',
    category: 'ephoto',
    commands: ['writetext', 'buatfoto-writetext', 'ep-wrieext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'writetext');
    }
};
