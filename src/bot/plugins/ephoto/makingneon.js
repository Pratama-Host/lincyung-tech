import { runEphotoEffect } from './_helper.js';

export default {
    name: 'makingneon',
    category: 'ephoto',
    commands: ['makingneon', 'buatfoto-makingneon', 'ep-makgeon'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'makingneon');
    }
};
