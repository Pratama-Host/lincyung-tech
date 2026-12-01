const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'writetext',
    category: 'ephoto',
    commands: ['writetext', 'buatfoto-writetext', 'ep-wrieext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'writetext');
    }
};
