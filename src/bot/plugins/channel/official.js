import identity from '../../../config/identity.js';
import __imp0 from '../../../utils/message-catalog.js';
const { renderMessage } = __imp0;

export default {
    name: 'official-channel',
    category: 'channel',
    commands: ['channel', 'kelolasaluran-saluran', 'ch-channel'],

    async execute(ctx) {
        const { Reply } = ctx;
        const channel = identity.channel;
        const owner = identity.owner;
        return Reply(renderMessage('info', {
            title: 'OFFICIAL CHANNEL',
            detail: 'Saluran resmi untuk pembaruan, informasi, dan pengumuman proyek Lincyung Tech.',
            rows: [
                { label: 'Nama', value: channel.name },
                { label: 'Owner', value: owner.name },
                { label: 'Nomor bot', value: `+${identity.bot.number}` },
                { label: 'Nomor owner', value: `+${owner.number}` },
                { label: 'ID saluran', value: `\`${channel.id}\`` }
            ],
            footer: channel.url
        }));
    }
};
