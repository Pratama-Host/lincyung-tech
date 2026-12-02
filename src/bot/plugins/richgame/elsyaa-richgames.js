import __imp0 from '../../../services/rich-message.js';
const { sendYouhuRichGame, YOUHU_GAMES } = __imp0;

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

export default {
    name: 'elsyaa-richgames',
    category: 'richgame',
    commands: ['ludo', 'main-ludo', 'rg-ludo', 'uno', 'main-uno', 'rg-uno', 'poker', 'main-poker', 'rg-poker', 'gaple', 'main-gaple', 'rg-gaple', 'dam', 'main-dam', 'rg-dam', 'othello', 'main-othello', 'rg-othello', 'ceme', 'main-ceme', 'rg-ceme', 'bjrich', 'main-bjrich', 'rg-bjrich', 'mafia', 'main-mafia', 'rg-mafia', 'undercover', 'main-undercover', 'rg-undcver', 'ulartanggarich', 'main-ulartanggarich', 'rg-ulagich', 'sudoku', 'main-sudoku', 'rg-sudoku', 'pong', 'main-pong', 'rg-pong', 'geodash', 'main-geodash', 'rg-geodash', 'typing', 'main-typing', 'rg-typing', 'whack', 'main-whack', 'rg-whack', 'catchstar', 'main-catchstar', 'rg-cathtar', 'colortest', 'main-colortest', 'rg-colrest', 'destroy', 'main-destroy', 'rg-destroy', 'mathrich', 'main-mathrich', 'rg-matrich'],

    async execute(ctx) {
        const { masdo, m, command, isCreator, Reply, checkLimit, addLimit } = ctx;
        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);

        const cmd = String(command || '').toLowerCase();
        const key = ALIAS_TO_GAME_KEY[cmd];
        const game = YOUHU_GAMES[key];
        if (!game) return false;

        await masdo.sendMessage(m.chat, { react: { text: game.emoji || '🎮', key: m.key } }).catch(() => {});
        await sendYouhuRichGame(masdo, m, key);
        addLimit(m.sender, isCreator);
        return true;
    }
};
