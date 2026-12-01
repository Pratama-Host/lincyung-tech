const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'royaltext',
    category: 'ephoto',
    commands: ['royaltext', 'buatfoto-royaltext', 'ep-roylext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'royaltext');
    }
};
