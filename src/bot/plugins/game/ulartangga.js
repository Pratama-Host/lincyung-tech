import __imp0 from '../../../services/games-extra.js';
const { handleUlarTanggaCmd } = __imp0;

export default {
    name: 'ulartangga',
    category: 'game',
    commands: ['ulartangga', 'main-ulartangga', 'gm-ulaagga'],

    async execute(ctx) {
        const { masdo, m, args, isCreator, usedPrefix } = ctx;

        await handleUlarTanggaCmd(masdo, m, args, usedPrefix, isCreator);
        return true;
    }
};
