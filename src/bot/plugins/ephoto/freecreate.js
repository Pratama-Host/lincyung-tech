import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'freecreate',
    category: 'ephoto',
    commands: ['freecreate', 'buatfoto-freecreate', 'ep-frerate'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'freecreate');
    }
};
