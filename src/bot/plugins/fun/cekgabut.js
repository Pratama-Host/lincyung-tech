const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'cekgabut',
    category: 'fun',
    commands: ['cekgabut', 'gabutcek', 'fn-cekabut'],
    commandAliases: { 'gabutcek': 'cekgabut', 'fn-cekabut': 'cekgabut' },

    async execute(ctx) {
        return runCekTrait(ctx, 'cekgabut');
    }
};
