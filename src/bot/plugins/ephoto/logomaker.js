import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'logomaker',
    category: 'ephoto',
    commands: ['logomaker', 'buatfoto-logomaker', 'ep-logmker'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'logomaker');
    }
};
