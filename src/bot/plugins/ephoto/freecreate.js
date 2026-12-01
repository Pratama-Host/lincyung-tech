const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'freecreate',
    category: 'ephoto',
    commands: ['freecreate', 'buatfoto-freecreate', 'ep-frerate'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'freecreate');
    }
};
