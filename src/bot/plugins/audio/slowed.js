import __imp0 from './_helper.js';
const { processAudioFilter } = __imp0;

export default {
    name: 'slowed',
    category: 'audio',
    commands: ['slowed', 'olahaudio-slowed', 'au-slowed', 'reverb', 'olahaudio-reverb', 'au-reverb'],

    async execute(ctx) {
        const cmd = String(ctx.command || '').toLowerCase();
        const filter = cmd === 'reverb'
            ? 'aecho=0.8:0.88:60|90:0.4|0.3'
            : 'asetrate=44100*0.85,aresample=44100,aecho=0.8:0.88:60:0.4';
        const effectName = cmd === 'reverb' ? 'Reverb' : 'Slowed Reverb';
        return processAudioFilter(ctx, { effectName, filter });
    }
};
