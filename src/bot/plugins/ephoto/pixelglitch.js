const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'pixelglitch',
    category: 'ephoto',
    commands: ['pixelglitch', 'buatfoto-pixelglitch', 'ep-pixgtch'],
    commandAliases: { 'buatfoto-pixelglitch': 'pixelglitch', 'ep-pixgtch': 'pixelglitch' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'pixelglitch');
    }
};
