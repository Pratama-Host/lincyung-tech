import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'cartoonstyle',
    category: 'ephoto',
    commands: ['cartoonstyle', 'buatfoto-cartoonstyle', 'ep-carnyle'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'cartoonstyle');
    }
};
