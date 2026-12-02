import * as botCtx from './context.js';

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
