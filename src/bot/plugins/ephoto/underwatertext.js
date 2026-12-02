import { runEphotoEffect } from './_helper.js';

export default {
    name: 'underwatertext',
    category: 'ephoto',
    commands: ['underwatertext', 'buatfoto-underwatertext', 'ep-undtext'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'underwatertext');
    }
};
