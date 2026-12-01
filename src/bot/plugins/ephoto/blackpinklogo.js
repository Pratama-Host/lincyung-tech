const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'blackpinklogo',
    category: 'ephoto',
    commands: ['blackpinklogo', 'buatfoto-blackpinklogo', 'ep-blaiogo'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'blackpinklogo');
    }
};
