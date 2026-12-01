const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'advancedglow',
    category: 'ephoto',
    commands: ['advancedglow', 'buatfoto-advancedglow', 'ep-advelow'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'advancedglow');
    }
};
