import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'multicoloredneon',
    category: 'ephoto',
    commands: ['multicoloredneon', 'buatfoto-multicoloredneon', 'ep-muloeon'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'multicoloredneon');
    }
};
