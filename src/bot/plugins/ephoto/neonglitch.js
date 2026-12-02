import { runEphotoEffect } from './_helper.js';

export default {
    name: 'neonglitch',
    category: 'ephoto',
    commands: ['neonglitch', 'buatfoto-neonglitch', 'ep-neoltch'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'neonglitch');
    }
};
