export default {
    name: 'kataacak',
    category: 'game',
    commands: ['kataacak', 'main-kataacak', 'gm-katacak'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
