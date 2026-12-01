const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'cekhoki',
    category: 'fun',
    commands: ['cekhoki', 'hokicek', 'fn-cekhoki'],

    async execute(ctx) {
        return runCekTrait(ctx, 'cekhoki');
    }
};
