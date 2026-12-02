import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'glitchtext',
    category: 'ephoto',
    commands: ['glitchtext', 'buatfoto-glitchtext', 'ep-glihext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'glitchtext');
    }
};
