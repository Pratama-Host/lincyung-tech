const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'ceksigma',
    category: 'fun',
    commands: ['ceksigma', 'sigmacek', 'fn-cekigma'],
    commandAliases: { 'sigmacek': 'ceksigma', 'fn-cekigma': 'ceksigma' },

    async execute(ctx) {
        return runCekTrait(ctx, 'ceksigma');
    }
};
