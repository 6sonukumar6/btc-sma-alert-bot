const fs = require("fs");
const path = require("path");

const STATE_DIR = path.join(__dirname, "..", "..", "data");

// The original (pre-multi-pair) bot kept a single file for BTC only.
// We keep reading it once as a fallback so the BTC bot's existing
// progress (lastCross, lastCandleTime, touchedSinceCross) isn't lost
// when upgrading to per-pair files.
const LEGACY_STATE_FILE = path.join(STATE_DIR, "state.json");
const LEGACY_PAIR = "B-BTC_USDT";

function stateFileFor(pair) {
  // Pair strings (e.g. "B-BTC_USDT") are already safe filename characters.
  return path.join(STATE_DIR, `state-${pair}.json`);
}

function defaultState() {
  return {
    // "golden" | "death" | null
    lastCross: null,
    lastCandleTime: null,
    touchedSinceCross: false,
  };
}

function loadState(pair) {
  const file = stateFileFor(pair);
  if (fs.existsSync(file)) {
    try {
      return JSON.parse(fs.readFileSync(file, "utf8"));
    } catch (e) {
      // fall through to default on any parse error
    }
  }

  // One-time migration: if this is BTC and the old single-pair file still
  // exists (and a new per-pair file hasn't been written yet), use it as
  // the starting state instead of resetting progress to zero.
  if (pair === LEGACY_PAIR && fs.existsSync(LEGACY_STATE_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(LEGACY_STATE_FILE, "utf8"));
    } catch (e) {
      // fall through to default
    }
  }

  return defaultState();
}

function saveState(pair, state) {
  if (!fs.existsSync(STATE_DIR)) {
    fs.mkdirSync(STATE_DIR, { recursive: true });
  }
  fs.writeFileSync(stateFileFor(pair), JSON.stringify(state, null, 2) + "\n");
}

module.exports = {
  loadState,
  saveState,
};
