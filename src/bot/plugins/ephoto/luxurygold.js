import { runEphotoEffect } from './_helper.js';

export default {
    name: 'luxurygold',
    category: 'ephoto',
    commands: ['luxurygold', 'buatfoto-luxurygold', 'ep-luxyold'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'luxurygold');
    }
};
