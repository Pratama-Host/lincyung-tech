import { runEphotoEffect } from './_helper.js';

export default {
    name: 'flagtext',
    category: 'ephoto',
    commands: ['flagtext', 'buatfoto-flagtext', 'ep-flatext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'flagtext');
    }
};
