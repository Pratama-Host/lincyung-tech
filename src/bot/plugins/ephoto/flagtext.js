import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'flagtext',
    category: 'ephoto',
    commands: ['flagtext', 'buatfoto-flagtext', 'ep-flatext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'flagtext');
    }
};
