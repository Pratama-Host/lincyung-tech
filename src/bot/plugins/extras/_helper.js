import { fileURLToPath as __f2p } from 'url';
const __filename = __f2p(import.meta.url);
const __dirname = __filename.replace(/[\/][^\/]*$/, '');
import path from 'path';
import __imp0 from 'url';
const { pathToFileURL } = __imp0;
import __imp1 from '../../../utils/formatter.js';
const { toBoldSans, toMono, toSmallCaps, formatNumber, trimText, formatDurationSec, formatCard } = __imp1;

const nativeImport = new Function('specifier', 'return import(specifier)');

const SCRAPER_CACHE = new Map();
async function loadScraper(filename) {
    if (SCRAPER_CACHE.has(filename)) return SCRAPER_CACHE.get(filename);
    const fullPath = path.join(__dirname, '..', '..', '..', 'services', 'scrapers', filename);
    const mod = await nativeImport(pathToFileURL(fullPath).href);
    SCRAPER_CACHE.set(filename, mod);
    return mod;
}

function getQuotedText(m) {
    return (
        m?.quoted?.text ||
        m?.quoted?.caption ||
        m?.quoted?.body ||
        ''
    ).trim();
}

async function fetchImageBufferSafe(url) {
    if (!url || !/^https?:\/\//i.test(url)) return null;
    try {
        const res = await fetch(url, {
            headers: { 'User-Agent': 'Mozilla/5.0' },
            signal: AbortSignal.timeout(15000)
        });
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        return Buffer.from(arr);
    } catch (_) {
        return null;
    }
}

export default {
    toBoldSans,
    toMono,
    toSmallCaps,
    formatNumber,
    trimText,
    formatDurationSec,
    formatCard,
    loadScraper,
    getQuotedText,
    fetchImageBufferSafe
};
