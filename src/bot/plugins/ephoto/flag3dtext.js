const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'flag3dtext',
    category: 'ephoto',
    commands: ['flag3dtext', 'buatfoto-flag3dtext', 'ep-fladext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'flag3dtext');
    }
};
