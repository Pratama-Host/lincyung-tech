const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'cekimut',
    category: 'fun',
    commands: ['cekimut', 'imutcek', 'fn-cekimut'],
    commandAliases: { 'imutcek': 'cekimut', 'fn-cekimut': 'cekimut' },

    async execute(ctx) {
        return runCekTrait(ctx, 'cekimut');
    }
};
