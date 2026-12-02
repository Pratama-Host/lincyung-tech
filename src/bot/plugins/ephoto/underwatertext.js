import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'underwatertext',
    category: 'ephoto',
    commands: ['underwatertext', 'buatfoto-underwatertext', 'ep-undtext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'underwatertext');
    }
};
