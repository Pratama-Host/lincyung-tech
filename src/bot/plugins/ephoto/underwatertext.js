const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'underwatertext',
    category: 'ephoto',
    commands: ['underwatertext', 'buatfoto-underwatertext', 'ep-undtext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'underwatertext');
    }
};
