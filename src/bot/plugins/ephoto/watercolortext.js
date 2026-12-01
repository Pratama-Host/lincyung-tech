const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'watercolortext',
    category: 'ephoto',
    commands: ['watercolortext', 'buatfoto-watercolortext', 'ep-watlext'],
    commandAliases: { 'buatfoto-watercolortext': 'watercolortext', 'ep-watlext': 'watercolortext' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'watercolortext');
    }
};
