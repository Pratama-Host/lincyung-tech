import { runEphotoEffect } from './_helper.js';

export default {
    name: 'lighteffects',
    category: 'ephoto',
    commands: ['lighteffects', 'buatfoto-lighteffects', 'ep-ligfcts'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'lighteffects');
    }
};
