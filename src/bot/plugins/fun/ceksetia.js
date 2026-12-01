const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'ceksetia',
    category: 'fun',
    commands: ['ceksetia', 'setiacek', 'fn-ceketia'],

    async execute(ctx) {
        return runCekTrait(ctx, 'ceksetia');
    }
};
