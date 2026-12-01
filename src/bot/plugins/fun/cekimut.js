const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'cekimut',
    category: 'fun',
    commands: ['cekimut', 'imutcek', 'fn-cekimut'],

    async execute(ctx) {
        return runCekTrait(ctx, 'cekimut');
    }
};
