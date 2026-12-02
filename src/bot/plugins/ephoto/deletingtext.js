import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'deletingtext',
    category: 'ephoto',
    commands: ['deletingtext', 'hapusetingtext', 'ep-delnext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'deletingtext');
    }
};
