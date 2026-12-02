import { runEphotoEffect } from './_helper.js';

export default {
    name: 'royaltext',
    category: 'ephoto',
    commands: ['royaltext', 'buatfoto-royaltext', 'ep-roylext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'royaltext');
    }
};
