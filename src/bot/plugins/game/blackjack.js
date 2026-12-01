const { handleBlackjackCmd } = require('../../../services/games-extra');

module.exports = {
    name: 'blackjack',
    category: 'game',
    commands: ['blackjack', 'bj', 'bj-join', 'bj-start', 'bj-hit', 'bj-stand', 'bj-double', 'bj-stop', 'bj-help', 'main-blackjack', 'gm-blakack', 'main-bj', 'gm-bj', 'main-bj-join', 'gm-bjjoin', 'main-bj-start', 'gm-bjstart', 'main-bj-hit', 'gm-bjhit', 'main-bj-stand', 'gm-bjstand', 'main-bj-double', 'gm-bjduble', 'main-bj-stop', 'gm-bjstop', 'main-bj-help', 'gm-bjhelp'],
    commandAliases: { 'main-blackjack': 'blackjack', 'gm-blakack': 'blackjack', 'main-bj': 'bj', 'gm-bj': 'bj', 'main-bj-join': 'bj-join', 'gm-bjjoin': 'bj-join', 'main-bj-start': 'bj-start', 'gm-bjstart': 'bj-start', 'main-bj-hit': 'bj-hit', 'gm-bjhit': 'bj-hit', 'main-bj-stand': 'bj-stand', 'gm-bjstand': 'bj-stand', 'main-bj-double': 'bj-double', 'gm-bjduble': 'bj-double', 'main-bj-stop': 'bj-stop', 'gm-bjstop': 'bj-stop', 'main-bj-help': 'bj-help', 'gm-bjhelp': 'bj-help' },

    async execute(ctx) {
        const { Dinz, m, command, args, isCreator, usedPrefix } = ctx;

        await handleBlackjackCmd(Dinz, m, command, args, usedPrefix, isCreator);
        return true;
    }
};
