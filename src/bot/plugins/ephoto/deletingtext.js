const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'deletingtext',
    category: 'ephoto',
    commands: ['deletingtext', 'hapusetingtext', 'ep-delnext'],
    commandAliases: { 'hapusetingtext': 'deletingtext', 'ep-delnext': 'deletingtext' },

    async execute(ctx) {
        return runEphotoEffect(ctx, 'deletingtext');
    }
};
