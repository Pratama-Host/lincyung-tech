import { runEphotoEffect } from './_helper.js';

export default {
    name: 'cartoonstyle',
    category: 'ephoto',
    commands: ['cartoonstyle', 'buatfoto-cartoonstyle', 'ep-carnyle'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'cartoonstyle');
    }
};
