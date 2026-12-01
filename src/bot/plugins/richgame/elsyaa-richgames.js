const { sendYouhuRichGame, YOUHU_GAMES } = require('../../../services/rich-message');

const ALIAS_TO_GAME_KEY = {
    ludo: 'ludo', ludorich: 'ludo',
    uno: 'uno', unorich: 'uno',
    poker: 'poker', pokerrich: 'poker',
    gaple: 'gaple', gaplerich: 'gaple',
    dam: 'dam', damrich: 'dam',
    othello: 'othello', othellorich: 'othello',
    ceme: 'ceme', cemerich: 'ceme',
    bjrich: 'bjrich',
    mafia: 'mafia', mafiarich: 'mafia',
    undercover: 'undercover', undercoverrich: 'undercover',
    ulartanggarich: 'ulartanggarich',
    sudoku: 'sudoku', sudokurich: 'sudoku',
    pong: 'pong', pongrich: 'pong',
    geodash: 'geodash', geodashrich: 'geodash',
    typing: 'typing', typingrich: 'typing',
    whack: 'whack', whackrich: 'whack',
    catchstar: 'catchstar', catchrich: 'catchstar',
    colortest: 'colortest', colorrich: 'colortest',
    destroy: 'destroy', destroyrich: 'destroy',
    mathrich: 'mathrich'
};

module.exports = {
    name: 'elsyaa-richgames',
    category: 'richgame',
    commands: Object.keys(ALIAS_TO_GAME_KEY),
    commandAliases: { 'main-ludo': 'ludo', 'rg-ludo': 'ludo', 'main-uno': 'uno', 'rg-uno': 'uno', 'main-poker': 'poker', 'rg-poker': 'poker', 'main-gaple': 'gaple', 'rg-gaple': 'gaple', 'main-dam': 'dam', 'rg-dam': 'dam', 'main-othello': 'othello', 'rg-othello': 'othello', 'main-ceme': 'ceme', 'rg-ceme': 'ceme', 'main-bjrich': 'bjrich', 'rg-bjrich': 'bjrich', 'main-mafia': 'mafia', 'rg-mafia': 'mafia', 'main-undercover': 'undercover', 'rg-undcver': 'undercover', 'main-ulartanggarich': 'ulartanggarich', 'rg-ulagich': 'ulartanggarich', 'main-sudoku': 'sudoku', 'rg-sudoku': 'sudoku', 'main-pong': 'pong', 'rg-pong': 'pong', 'main-geodash': 'geodash', 'rg-geodash': 'geodash', 'main-typing': 'typing', 'rg-typing': 'typing', 'main-whack': 'whack', 'rg-whack': 'whack', 'main-catchstar': 'catchstar', 'rg-cathtar': 'catchstar', 'main-colortest': 'colortest', 'rg-colrest': 'colortest', 'main-destroy': 'destroy', 'rg-destroy': 'destroy', 'main-mathrich': 'mathrich', 'rg-matrich': 'mathrich' },

    async execute(ctx) {
        const { Dinz, m, command, isCreator, Reply, checkLimit, addLimit } = ctx;
        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);

        const cmd = String(command || '').toLowerCase();
        const key = ALIAS_TO_GAME_KEY[cmd];
        const game = YOUHU_GAMES[key];
        if (!game) return false;

        await Dinz.sendMessage(m.chat, { react: { text: game.emoji || '🎮', key: m.key } }).catch(() => {});
        await sendYouhuRichGame(Dinz, m, key);
        addLimit(m.sender, isCreator);
        return true;
    }
};
