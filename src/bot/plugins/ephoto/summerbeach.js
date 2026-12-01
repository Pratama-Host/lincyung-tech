const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'summerbeach',
    category: 'ephoto',
    commands: ['summerbeach', 'buatfoto-summerbeach', 'ep-sumrach'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'summerbeach');
    }
};
