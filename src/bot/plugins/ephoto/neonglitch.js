import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'neonglitch',
    category: 'ephoto',
    commands: ['neonglitch', 'buatfoto-neonglitch', 'ep-neoltch'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'neonglitch');
    }
};
