import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'glowingtext',
    category: 'ephoto',
    commands: ['glowingtext', 'buatfoto-glowingtext', 'ep-glonext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'glowingtext');
    }
};
