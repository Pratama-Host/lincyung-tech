module.exports = {
    name: 'siapakahaku',
    category: 'game',
    commands: ['siapakahaku', 'main-siapakahaku', 'gm-siakaku'],

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
