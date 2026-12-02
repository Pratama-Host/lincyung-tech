import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'flag3dtext',
    category: 'ephoto',
    commands: ['flag3dtext', 'buatfoto-flag3dtext', 'ep-fladext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'flag3dtext');
    }
};
