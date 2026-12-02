import { fileURLToPath as __f2p } from 'url';
const __filename = __f2p(import.meta.url);
import fs from 'fs';
import chalk from 'chalk';
import '../../../settings.js';

import menuRegistry from '../../services/menu-registry.js';

// The whole `.menu` family — global.menuXXX, global.allmenu, global.mainmenu, menugc, menusewa —
// is derived from the live plugin registry instead of hand-written lists. Every plugin folder
// becomes a category, commands are grouped per category and sorted alphabetically, and unknown
// folders are auto-promoted. A hot-reload therefore flows straight through the menu with no
// restart. See src/services/menu-registry.js and src/core/plugins.js (notifyMenuRefresh).
menuRegistry.installGlobalMenus();

let file = require.resolve(__filename);
fs.unwatchFile(file);
fs.watchFile(file, () => {
    fs.unwatchFile(file);
    console.log(chalk.redBright(`Update ${__filename}`));
    delete require.cache[file];
    require(file);
});
