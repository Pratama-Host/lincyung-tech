const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'deletingtext',
    category: 'ephoto',
    commands: ['deletingtext', 'hapusetingtext', 'ep-delnext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'deletingtext');
    }
};
