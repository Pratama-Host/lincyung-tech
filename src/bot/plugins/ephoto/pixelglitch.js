const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'pixelglitch',
    category: 'ephoto',
    commands: ['pixelglitch', 'buatfoto-pixelglitch', 'ep-pixgtch'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'pixelglitch');
    }
};
