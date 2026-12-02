import { runEphotoEffect } from './_helper.js';

export default {
    name: 'blackpinkstyle',
    category: 'ephoto',
    commands: ['blackpinkstyle', 'buatfoto-blackpinkstyle', 'ep-blanyle'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'blackpinkstyle');
    }
};
