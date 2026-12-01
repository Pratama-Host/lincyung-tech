const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'galaxystyle',
    category: 'ephoto',
    commands: ['galaxystyle', 'buatfoto-galaxystyle', 'ep-galyyle'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'galaxystyle');
    }
};
