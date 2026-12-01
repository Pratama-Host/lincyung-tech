module.exports = {
    name: 'kataacak',
    category: 'game',
    commands: ['kataacak', 'main-kataacak', 'gm-katacak'],
    commandAliases: { 'main-kataacak': 'kataacak', 'gm-katacak': 'kataacak' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
