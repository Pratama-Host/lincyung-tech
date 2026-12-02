import { runEphotoEffect } from './_helper.js';

export default {
    name: 'gradienttext',
    category: 'ephoto',
    commands: ['gradienttext', 'buatfoto-gradienttext', 'ep-granext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'gradienttext');
    }
};
