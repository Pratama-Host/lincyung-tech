import { runEphotoEffect } from './_helper.js';

export default {
    name: 'multicoloredneon',
    category: 'ephoto',
    commands: ['multicoloredneon', 'buatfoto-multicoloredneon', 'ep-muloeon'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'multicoloredneon');
    }
};
