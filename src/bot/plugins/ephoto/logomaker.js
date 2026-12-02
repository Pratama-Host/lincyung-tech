import { runEphotoEffect } from './_helper.js';

export default {
    name: 'logomaker',
    category: 'ephoto',
    commands: ['logomaker', 'buatfoto-logomaker', 'ep-logmker'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'logomaker');
    }
};
