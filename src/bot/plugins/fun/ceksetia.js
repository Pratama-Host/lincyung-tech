const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'ceksetia',
    category: 'fun',
    commands: ['ceksetia', 'setiacek', 'fn-ceketia'],
    commandAliases: { 'setiacek': 'ceksetia', 'fn-ceketia': 'ceksetia' },

    async execute(ctx) {
        return runCekTrait(ctx, 'ceksetia');
    }
};
