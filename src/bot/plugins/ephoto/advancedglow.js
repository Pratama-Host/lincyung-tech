import { runEphotoEffect } from './_helper.js';

export default {
    name: 'advancedglow',
    category: 'ephoto',
    commands: ['advancedglow', 'buatfoto-advancedglow', 'ep-advelow'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'advancedglow');
    }
};
