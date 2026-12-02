export default {
    name: 'ping',
    category: 'owner',
    commands: ['ping', 'kelola-ping', 'ow-ping'],

    async execute(ctx) {
        const { masdo, m, text, Reply } = ctx;

        const start = Date.now();
        await masdo.sendMessage(m.chat, { react: { text: '🏓', key: m.key } }).catch(() => {});
        const end = Date.now();
        const speed = end - start;
        Reply(`\`⌜ Ping ⌟\`\n> ◦ Kecepatan : *${speed} ms*\n> ◦ Status : *${speed < 500 ? 'Sangat Cepat' : speed < 1000 ? 'Normal' : 'Lambat'}*`);
        return true;
    }
};
