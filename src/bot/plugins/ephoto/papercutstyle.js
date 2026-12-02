import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'papercutstyle',
    category: 'ephoto',
    commands: ['papercutstyle', 'buatfoto-papercutstyle', 'ep-papuyle'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'papercutstyle');
    }
};
