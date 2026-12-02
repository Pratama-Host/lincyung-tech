export default {
    name: 'family100',
    category: 'game',
    commands: ['family100', 'main-family100', 'gm-faml100'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
