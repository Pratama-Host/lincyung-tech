import __imp0 from './_helper.js';
const { formatCard, getGroupObj } = __imp0;

export default {
    name: 'intro',
    category: 'group',
    commands: ['intro', 'kelolagrup-intro', 'gr-intro'],

    async execute(ctx) {
        const { m, body, Reply } = ctx;

        if (!m.isGroup) return Reply(global.mess.group);
        const intro = getGroupObj(m.chat).introText || `Nama:\nUmur:\nAsal Kota:\nHobi:\nGender:`;
        return Reply(formatCard({ icon: '👋', title: 'FORMAT INTRO MEMBER', body: intro }));
    }
};
