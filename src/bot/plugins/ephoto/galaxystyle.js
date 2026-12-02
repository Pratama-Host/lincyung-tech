import { runEphotoEffect } from './_helper.js';

export default {
    name: 'galaxystyle',
    category: 'ephoto',
    commands: ['galaxystyle', 'buatfoto-galaxystyle', 'ep-galyyle'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'galaxystyle');
    }
};
