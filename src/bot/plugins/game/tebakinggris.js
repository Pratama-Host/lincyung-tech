export default {
    name: 'tebakinggris',
    category: 'game',
    commands: ['tebakinggris', 'main-tebakinggris', 'gm-tebnris'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
