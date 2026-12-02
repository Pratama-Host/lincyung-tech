export default {
    name: 'siapakahaku',
    category: 'game',
    commands: ['siapakahaku', 'main-siapakahaku', 'gm-siakaku'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
