import { handleUlarTanggaCmd } from '../../../services/games-extra.js';

export default {
    name: 'ulartangga',
    category: 'game',
    commands: ['ulartangga', 'main-ulartangga', 'gm-ulaagga'],

    async execute(ctx) {
        const { Dinz, m, args, isCreator, usedPrefix } = ctx;

        await handleUlarTanggaCmd(Dinz, m, args, usedPrefix, isCreator);
        return true;
    }
};
