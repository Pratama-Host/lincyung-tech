const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'neonglitch',
    category: 'ephoto',
    commands: ['neonglitch', 'buatfoto-neonglitch', 'ep-neoltch'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'neonglitch');
    }
};
