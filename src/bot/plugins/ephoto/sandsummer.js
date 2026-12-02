import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'sandsummer',
    category: 'ephoto',
    commands: ['sandsummer', 'buatfoto-sandsummer', 'ep-sanumer'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'sandsummer');
    }
};
