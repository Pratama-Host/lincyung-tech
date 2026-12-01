const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'cekgamer',
    category: 'fun',
    commands: ['cekgamer', 'gamercek', 'fn-cekamer'],

    async execute(ctx) {
        return runCekTrait(ctx, 'cekgamer');
    }
};
