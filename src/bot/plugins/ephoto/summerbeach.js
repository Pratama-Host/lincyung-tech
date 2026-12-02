import { runEphotoEffect } from './_helper.js';

export default {
    name: 'summerbeach',
    category: 'ephoto',
    commands: ['summerbeach', 'buatfoto-summerbeach', 'ep-sumrach'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'summerbeach');
    }
};
