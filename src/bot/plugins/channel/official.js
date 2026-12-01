const identity = require('../../../config/identity');
const { renderMessage } = require('../../../utils/message-catalog');

module.exports = {
    name: 'official-channel',
    category: 'channel',
    commands: ['channel', 'officialchannel', 'saluranresmi', 'kelolasaluran-saluran', 'ch-channel'],
    commandAliases: { 'kelolasaluran-saluran': 'channel', 'ch-channel': 'channel' },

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
