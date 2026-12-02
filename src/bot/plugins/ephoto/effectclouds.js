import { runEphotoEffect } from './_helper.js';

export default {
    name: 'effectclouds',
    category: 'ephoto',
    commands: ['effectclouds', 'buatfoto-effectclouds', 'ep-effcuds'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'effectclouds');
    }
};
