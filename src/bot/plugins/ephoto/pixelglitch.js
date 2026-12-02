import { runEphotoEffect } from './_helper.js';

export default {
    name: 'pixelglitch',
    category: 'ephoto',
    commands: ['pixelglitch', 'buatfoto-pixelglitch', 'ep-pixgtch'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'pixelglitch');
    }
};
