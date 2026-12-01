const { FAKTA_UNIK } = require('./_helper');

module.exports = {
    name: 'faktaunik',
    category: 'fun',
    commands: ['faktaunik', 'main-faktaunik', 'fn-fakanik'],
    commandAliases: { 'main-faktaunik': 'faktaunik', 'fn-fakanik': 'faktaunik' },

    async execute(ctx) {
        const { Reply } = ctx;

        return Reply(`💡 *Fakta Unik:*\n${FAKTA_UNIK[Math.floor(Math.random() * FAKTA_UNIK.length)]}`);
    }
};
