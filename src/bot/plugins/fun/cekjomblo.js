const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'cekjomblo',
    category: 'fun',
    commands: ['cekjomblo', 'jomblocek', 'fn-cekoblo'],

    async execute(ctx) {
        return runCekTrait(ctx, 'cekjomblo');
    }
};
