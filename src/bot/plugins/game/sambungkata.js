export default {
    name: 'sambungkata',
    category: 'game',
    commands: ['sambungkata', 'main-sambungkata', 'gm-samnata'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
