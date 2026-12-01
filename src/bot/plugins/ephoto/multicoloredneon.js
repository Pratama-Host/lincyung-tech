const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'multicoloredneon',
    category: 'ephoto',
    commands: ['multicoloredneon', 'buatfoto-multicoloredneon', 'ep-muloeon'],
    commandAliases: { 'buatfoto-multicoloredneon': 'multicoloredneon', 'ep-muloeon': 'multicoloredneon' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'multicoloredneon');
    }
};
