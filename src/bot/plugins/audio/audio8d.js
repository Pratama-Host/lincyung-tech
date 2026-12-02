import { processAudioFilter } from './_helper.js';

export default {
    name: 'audio8d',
    category: 'audio',
    commands: ['8d', 'olahaudio-8d', 'au-8d'],

    async execute(ctx) {
        const filter = 'apulsator=hz=0.125:amount=1';
        return processAudioFilter(ctx, { effectName: '8D Surround Audio', filter });
    }
};
