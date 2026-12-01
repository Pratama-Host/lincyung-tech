const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'logomaker',
    category: 'ephoto',
    commands: ['logomaker', 'buatfoto-logomaker', 'ep-logmker'],
    commandAliases: { 'buatfoto-logomaker': 'logomaker', 'ep-logmker': 'logomaker' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'logomaker');
    }
};
