import __imp0 from '../../../services/games-extra.js';
const { handleBlackjackCmd } = __imp0;

export default {
    name: 'blackjack',
    category: 'game',
    commands: ['blackjack', 'main-blackjack', 'gm-blakack', 'bj', 'main-bj', 'gm-bj', 'bj-join', 'main-bj-join', 'gm-bjjoin', 'bj-start', 'main-bj-start', 'gm-bjstart', 'bj-hit', 'main-bj-hit', 'gm-bjhit', 'bj-stand', 'main-bj-stand', 'gm-bjstand', 'bj-double', 'main-bj-double', 'gm-bjduble', 'bj-stop', 'main-bj-stop', 'gm-bjstop', 'bj-help', 'main-bj-help', 'gm-bjhelp'],

    async execute(ctx) {
        const { masdo, m, command, args, isCreator, usedPrefix } = ctx;

        await handleBlackjackCmd(masdo, m, command, args, usedPrefix, isCreator);
        return true;
    }
};
