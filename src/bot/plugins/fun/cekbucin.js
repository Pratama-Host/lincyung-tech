const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'cekbucin',
    category: 'fun',
    commands: ['cekbucin', 'bucincek', 'fn-cekucin'],

    async execute(ctx) {
        return runCekTrait(ctx, 'cekbucin');
    }
};
