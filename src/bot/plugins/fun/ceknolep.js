const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'ceknolep',
    category: 'fun',
    commands: ['ceknolep', 'nolepcek', 'fn-cekolep'],

    async execute(ctx) {
        return runCekTrait(ctx, 'ceknolep');
    }
};
