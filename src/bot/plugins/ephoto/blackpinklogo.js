import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'blackpinklogo',
    category: 'ephoto',
    commands: ['blackpinklogo', 'buatfoto-blackpinklogo', 'ep-blaiogo'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'blackpinklogo');
    }
};
