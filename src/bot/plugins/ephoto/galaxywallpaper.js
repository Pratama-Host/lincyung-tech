import { runEphotoEffect } from './_helper.js';

export default {
    name: 'galaxywallpaper',
    category: 'ephoto',
    commands: ['galaxywallpaper', 'buatfoto-galaxywallpaper', 'ep-galaper'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'galaxywallpaper');
    }
};
