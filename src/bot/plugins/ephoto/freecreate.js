const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'freecreate',
    category: 'ephoto',
    commands: ['freecreate', 'buatfoto-freecreate', 'ep-frerate'],
    commandAliases: { 'buatfoto-freecreate': 'freecreate', 'ep-frerate': 'freecreate' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'freecreate');
    }
};
