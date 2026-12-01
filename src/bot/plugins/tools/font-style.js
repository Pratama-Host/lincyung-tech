module.exports = {
    name: 'font-style',
    category: 'tools',
    commands: ['font1', 'font2', 'font3', 'font4', 'font5', 'font6', 'font7', 'font8', 'font9', 'font10', 'olah-font1', 'tl-font1', 'olah-font2', 'tl-font2', 'olah-font3', 'tl-font3', 'olah-font4', 'tl-font4', 'olah-font5', 'tl-font5', 'olah-font6', 'tl-font6', 'olah-font7', 'tl-font7', 'olah-font8', 'tl-font8', 'olah-font9', 'tl-font9', 'olah-font10', 'tl-font10'],
    commandAliases: { 'olah-font1': 'font1', 'tl-font1': 'font1', 'olah-font2': 'font2', 'tl-font2': 'font2', 'olah-font3': 'font3', 'tl-font3': 'font3', 'olah-font4': 'font4', 'tl-font4': 'font4', 'olah-font5': 'font5', 'tl-font5': 'font5', 'olah-font6': 'font6', 'tl-font6': 'font6', 'olah-font7': 'font7', 'tl-font7': 'font7', 'olah-font8': 'font8', 'tl-font8': 'font8', 'olah-font9': 'font9', 'tl-font9': 'font9', 'olah-font10': 'font10', 'tl-font10': 'font10' },

    async execute(ctx) {
        const { m, command, text, isCreator, Reply, example, checkLimit, addLimit, formatFancyFont } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        const rawInput = text || (m.quoted && m.quoted.text) || '';
        if (!rawInput || rawInput.trim().length === 0) {
            return Reply(example("Teks yang ingin diubah"));
        }
        const fontKey = command.toLowerCase();
        const converted = formatFancyFont(rawInput.trim(), fontKey);
        addLimit(m.sender, isCreator);
        return Reply(converted);
    }
};
