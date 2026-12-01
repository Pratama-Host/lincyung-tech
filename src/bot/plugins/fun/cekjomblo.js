const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'cekjomblo',
    category: 'fun',
    commands: ['cekjomblo', 'jomblocek', 'fn-cekoblo'],
    commandAliases: { 'jomblocek': 'cekjomblo', 'fn-cekoblo': 'cekjomblo' },

    async execute(ctx) {
        return runCekTrait(ctx, 'cekjomblo');
    }
};
