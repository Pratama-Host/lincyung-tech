import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'makingneon',
    category: 'ephoto',
    commands: ['makingneon', 'buatfoto-makingneon', 'ep-makgeon'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'makingneon');
    }
};
