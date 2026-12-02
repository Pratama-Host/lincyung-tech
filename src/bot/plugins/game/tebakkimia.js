export default {
    name: 'tebakkimia',
    category: 'game',
    commands: ['tebakkimia', 'main-tebakkimia', 'gm-tebkmia'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
