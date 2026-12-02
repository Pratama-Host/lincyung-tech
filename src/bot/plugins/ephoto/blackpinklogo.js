import { runEphotoEffect } from './_helper.js';

export default {
    name: 'blackpinklogo',
    category: 'ephoto',
    commands: ['blackpinklogo', 'buatfoto-blackpinklogo', 'ep-blaiogo'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'blackpinklogo');
    }
};
