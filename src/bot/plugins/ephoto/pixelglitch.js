import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'pixelglitch',
    category: 'ephoto',
    commands: ['pixelglitch', 'buatfoto-pixelglitch', 'ep-pixgtch'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'pixelglitch');
    }
};
