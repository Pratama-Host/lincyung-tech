export default {
    name: 'sistemsewa',
    category: 'group',
    commands: ['sistemsewa', 'kelolagrup-sistemsewa', 'gr-sismewa'],

    async execute(ctx) {
        const { masdo, args, isCreator, Reply, botCtx } = ctx;

        if (!isCreator) return Reply(global.mess.owner);
        const arg = (args[0] || '').toLowerCase();
        const current = botCtx.getSection('sistemsewa', masdo) || { enabled: false };
        if (arg === 'on' || arg === 'aktif' || arg === 'true') {
            botCtx.setSection('sistemsewa', { enabled: true, explicit: true }, masdo);
            return Reply('`⌜ Sistem Sewa ⌟`\n> ◦ Status : *AKTIF*\n> ◦ Info : *Hanya grup terdaftar sewa (dan owner) yang bisa memakai bot*');
        }
        if (arg === 'off' || arg === 'mati' || arg === 'false') {
            botCtx.setSection('sistemsewa', { enabled: false, explicit: true }, masdo);
            return Reply('`⌜ Sistem Sewa ⌟`\n> ◦ Status : *NONAKTIF*\n> ◦ Info : *Semua grup bebas memakai bot*');
        }
        return Reply(`\`⌜ Sistem Sewa ⌟\`\n> ◦ Status : *${current.enabled ? 'AKTIF' : 'NONAKTIF'}*\n> ◦ Penggunaan : *.sistemsewa on* / *.sistemsewa off*`);
    }
};
