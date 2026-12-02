import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'gradienttext',
    category: 'ephoto',
    commands: ['gradienttext', 'buatfoto-gradienttext', 'ep-granext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'gradienttext');
    }
};
