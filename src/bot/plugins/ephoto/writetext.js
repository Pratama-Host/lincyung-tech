const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'writetext',
    category: 'ephoto',
    commands: ['writetext', 'buatfoto-writetext', 'ep-wrieext'],
    commandAliases: { 'buatfoto-writetext': 'writetext', 'ep-wrieext': 'writetext' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'writetext');
    }
};
