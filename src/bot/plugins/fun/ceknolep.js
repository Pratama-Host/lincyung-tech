const { runCekTrait } = require('./_helper');

module.exports = {
    name: 'ceknolep',
    category: 'fun',
    commands: ['ceknolep', 'nolepcek', 'fn-cekolep'],
    commandAliases: { 'nolepcek': 'ceknolep', 'fn-cekolep': 'ceknolep' },

    async execute(ctx) {
        return runCekTrait(ctx, 'ceknolep');
    }
};
