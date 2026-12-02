import { runEphotoEffect } from './_helper.js';

export default {
    name: 'sandsummer',
    category: 'ephoto',
    commands: ['sandsummer', 'buatfoto-sandsummer', 'ep-sanumer'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'sandsummer');
    }
};
