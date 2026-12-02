import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'royaltext',
    category: 'ephoto',
    commands: ['royaltext', 'buatfoto-royaltext', 'ep-roylext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'royaltext');
    }
};
