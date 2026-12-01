const { runEphotoEffect } = require('./_helper');

module.exports = {
    name: 'galaxywallpaper',
    category: 'ephoto',
    commands: ['galaxywallpaper', 'buatfoto-galaxywallpaper', 'ep-galaper'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'galaxywallpaper');
    }
};
