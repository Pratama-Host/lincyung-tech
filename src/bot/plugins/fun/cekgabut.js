const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'cekgabut',
    category: 'fun',
    commands: ['cekgabut', 'gabutcek', 'fn-cekabut'],

    async execute(ctx) {
        return runCekTrait(ctx, 'cekgabut');
    }
};
