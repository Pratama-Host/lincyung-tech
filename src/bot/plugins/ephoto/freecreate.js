import { runEphotoEffect } from './_helper.js';

export default {
    name: 'freecreate',
    category: 'ephoto',
    commands: ['freecreate', 'buatfoto-freecreate', 'ep-frerate'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'freecreate');
    }
};
