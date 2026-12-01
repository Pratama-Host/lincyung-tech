const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'papercutstyle',
    category: 'ephoto',
    commands: ['papercutstyle', 'buatfoto-papercutstyle', 'ep-papuyle'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'papercutstyle');
    }
};
