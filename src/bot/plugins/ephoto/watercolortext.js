const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'watercolortext',
    category: 'ephoto',
    commands: ['watercolortext', 'buatfoto-watercolortext', 'ep-watlext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'watercolortext');
    }
};
