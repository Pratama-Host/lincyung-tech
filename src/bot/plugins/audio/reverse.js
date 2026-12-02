import __imp0 from './_helper.js';
const { processAudioFilter } = __imp0;

export default {
    name: 'reverse',
    category: 'audio',
    commands: ['reverse', 'olahaudio-reverse', 'au-reverse'],

    async execute(ctx) {
        return processAudioFilter(ctx, { effectName: 'Reverse Audio', filter: 'areverse' });
    }
};
