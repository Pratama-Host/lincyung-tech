import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'lighteffects',
    category: 'ephoto',
    commands: ['lighteffects', 'buatfoto-lighteffects', 'ep-ligfcts'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'lighteffects');
    }
};
