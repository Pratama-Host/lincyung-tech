import { fileURLToPath as __f2p } from 'url';
const __filename = __f2p(import.meta.url);
import '../../settings.js';
import fs from 'fs';
import chalk from 'chalk';
import botCtx from './context.js';

class DataBase {
    getFile = () => {
        return botCtx.getDatabasePath();
    }

    getMode = () => {
        return botCtx.getStorageMode();
    }

    read = async () => {
        if (botCtx.isJadibotContext()) {
            return botCtx.getJadibotMemoryDb(botCtx.getJadibotNumber());
        }
        const res = await botCtx.initStorage();
        return res.data;
    }

    write = async (data, force = false) => {
        if (botCtx.isJadibotContext()) {
            botCtx.setJadibotMemoryDb(botCtx.getJadibotNumber(), data || global.db);
            return botCtx.flushStorage(force);
        }
        if (data) {
            botCtx.setJadibotMemoryDb(null, data);
        }
        return botCtx.flushStorage(force);
    }
}

export default DataBase;

let file = require.resolve(__filename);
fs.unwatchFile(file);
fs.watchFile(file, () => {
    fs.unwatchFile(file);
    console.log(chalk.redBright(`Update ${__filename}`));
    delete require.cache[file];
    require(file);
});
