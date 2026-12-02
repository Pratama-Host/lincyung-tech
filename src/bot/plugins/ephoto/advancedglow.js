import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'advancedglow',
    category: 'ephoto',
    commands: ['advancedglow', 'buatfoto-advancedglow', 'ep-advelow'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'advancedglow');
    }
};
