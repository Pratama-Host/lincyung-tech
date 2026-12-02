import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'galaxywallpaper',
    category: 'ephoto',
    commands: ['galaxywallpaper', 'buatfoto-galaxywallpaper', 'ep-galaper'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'galaxywallpaper');
    }
};
