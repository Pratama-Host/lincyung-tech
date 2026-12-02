import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'luxurygold',
    category: 'ephoto',
    commands: ['luxurygold', 'buatfoto-luxurygold', 'ep-luxyold'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'luxurygold');
    }
};
