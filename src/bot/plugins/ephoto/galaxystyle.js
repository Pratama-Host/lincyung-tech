import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'galaxystyle',
    category: 'ephoto',
    commands: ['galaxystyle', 'buatfoto-galaxystyle', 'ep-galyyle'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'galaxystyle');
    }
};
