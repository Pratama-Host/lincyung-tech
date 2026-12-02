import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'effectclouds',
    category: 'ephoto',
    commands: ['effectclouds', 'buatfoto-effectclouds', 'ep-effcuds'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'effectclouds');
    }
};
