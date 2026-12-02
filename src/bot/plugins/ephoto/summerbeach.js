import __imp0 from './_helper.js';
const { runEphotoEffect } = __imp0;

export default {
    name: 'summerbeach',
    category: 'ephoto',
    commands: ['summerbeach', 'buatfoto-summerbeach', 'ep-sumrach'],

    async execute(ctx) {
        return runEphotoEffect(ctx, 'summerbeach');
    }
};
