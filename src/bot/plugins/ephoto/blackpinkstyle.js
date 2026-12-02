import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'blackpinkstyle',
    category: 'ephoto',
    commands: ['blackpinkstyle', 'buatfoto-blackpinkstyle', 'ep-blanyle'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'blackpinkstyle');
    }
};
