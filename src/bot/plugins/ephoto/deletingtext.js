import { runEphotoEffect } from './_helper.js';

export default {
    name: 'deletingtext',
    category: 'ephoto',
    commands: ['deletingtext', 'hapusetingtext', 'ep-delnext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'deletingtext');
    }
};
