const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'sandsummer',
    category: 'ephoto',
    commands: ['sandsummer', 'buatfoto-sandsummer', 'ep-sanumer'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'sandsummer');
    }
};
