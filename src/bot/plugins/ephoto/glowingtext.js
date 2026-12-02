import { runEphotoEffect } from './_helper.js';

export default {
    name: 'glowingtext',
    category: 'ephoto',
    commands: ['glowingtext', 'buatfoto-glowingtext', 'ep-glonext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'glowingtext');
    }
};
