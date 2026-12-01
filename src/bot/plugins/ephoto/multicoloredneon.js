const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'multicoloredneon',
    category: 'ephoto',
    commands: ['multicoloredneon', 'buatfoto-multicoloredneon', 'ep-muloeon'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'multicoloredneon');
    }
};
