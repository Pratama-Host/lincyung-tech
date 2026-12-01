const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'ceksigma',
    category: 'fun',
    commands: ['ceksigma', 'sigmacek', 'fn-cekigma'],

    async execute(ctx) {
        return runCekTrait(ctx, 'ceksigma');
    }
};
