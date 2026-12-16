require("dotenv").config();

// CoinDCX pair format — 'B-BTC_USDT', 'B-ETH_USDT' are perpetual futures pairs.
// PAIRS controls which markets the bot scans every run, each tracked with
// its own independent crossover/touch state (they won't line up on the
// same candles). Set PAIRS as a comma-separated list, e.g.:
//   PAIRS=B-BTC_USDT,B-ETH_USDT
const PAIRS = (process.env.PAIRS || process.env.PAIR || "B-BTC_USDT,B-ETH_USDT")
  .split(",")
  .map((p) => p.trim())
  .filter(Boolean);

module.exports = {
  PAIRS,
  // Kept for anything that still wants a single default pair (e.g. the
  // backtest script's default when no --pair is given).
  PAIR: PAIRS[0],

  // "futures" = CoinDCX perpetual futures candles (default, matches the futures chart)
  // "spot"    = CoinDCX spot candles
  SOURCE: (process.env.SOURCE || "futures").toLowerCase(),

  // Supported intervals: 1m, 5m, 15m, 1h, 1d
  INTERVAL: process.env.INTERVAL || "15m",

  FAST_LEN: parseInt(process.env.FAST_LEN || "50", 10),
  SLOW_LEN: parseInt(process.env.SLOW_LEN || "200", 10),

  TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN || "",
  TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID || "",
};
