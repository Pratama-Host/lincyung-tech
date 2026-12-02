import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: '1917style',
    category: 'ephoto',
    commands: ['1917style', 'buatfoto-1917style', 'ep-191syle'],

    async execute(ctx) {
        return runEphotoEffect(ctx, '1917style');
    }
};
