const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'cekgamer',
    category: 'fun',
    commands: ['cekgamer', 'gamercek', 'fn-cekamer'],
    commandAliases: { 'gamercek': 'cekgamer', 'fn-cekamer': 'cekgamer' },

    async execute(ctx) {
        return runCekTrait(ctx, 'cekgamer');
    }
};
