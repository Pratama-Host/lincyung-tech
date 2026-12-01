const { processAudioFilter } = require('./_helper');

module.exports = {
    name: 'reverse',
    category: 'audio',
    commands: ['reverse', 'reverseaudio', 'olahaudio-reverse', 'au-reverse'],
    commandAliases: { 'olahaudio-reverse': 'reverse', 'au-reverse': 'reverse' },

    async execute(ctx) {
        return processAudioFilter(ctx, { effectName: 'Reverse Audio', filter: 'areverse' });
    }
};
