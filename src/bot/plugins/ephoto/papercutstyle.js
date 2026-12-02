import { runEphotoEffect } from './_helper.js';

export default {
    name: 'papercutstyle',
    category: 'ephoto',
    commands: ['papercutstyle', 'buatfoto-papercutstyle', 'ep-papuyle'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'papercutstyle');
    }
};
