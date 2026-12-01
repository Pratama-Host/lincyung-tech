const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'flagtext',
    category: 'ephoto',
    commands: ['flagtext', 'buatfoto-flagtext', 'ep-flatext'],
    commandAliases: { 'buatfoto-flagtext': 'flagtext', 'ep-flatext': 'flagtext' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'flagtext');
    }
};
