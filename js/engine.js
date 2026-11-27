// APNA UPI ID YAHAN SET KAREIN
const MERCHANT_UPI_ID = "9509291739-2@axl";
const MERCHANT_NAME = "ROYAL66";

// Cumulative Deposit VIP Levels
const VIP_LEVELS = [
  { level: 0, name: "VIP 0", minDeposit: 0, weekly: 0, upgrade: 0, gullakRate: 0.005, gullakLabel: "0.5%" },
  { level: 1, name: "VIP 1", minDeposit: 200, weekly: 3, upgrade: 7, gullakRate: 0.006, gullakLabel: "0.6%" },
  { level: 2, name: "VIP 2", minDeposit: 1000, weekly: 11, upgrade: 37, gullakRate: 0.008, gullakLabel: "0.8%" },
  { level: 3, name: "VIP 3", minDeposit: 5000, weekly: 37, upgrade: 177, gullakRate: 0.011, gullakLabel: "1.1%" },
  { level: 4, name: "VIP 4", minDeposit: 20000, weekly: 177, upgrade: 777, gullakRate: 0.017, gullakLabel: "1.7%" },
  { level: 5, name: "VIP 5", minDeposit: 50000, weekly: 777, upgrade: 2777, gullakRate: 0.025, gullakLabel: "2.5%" }
];

// All 63 Games List (13 Core + 10 Batch-1 + 10 Batch-2 + 10 Batch-3 + 10 Batch-4 + 10 Batch-5)
const GAMES_LIST = [
  { id: "fortunegems", name: "Fortune Gems 500", icon: "💎", cat: ["HOT", "SLOT"], color: "from-amber-500 to-red-900", tag: "500X" },
  { id: "aviator", name: "Aviator", icon: "✈️", cat: ["HOT", "CRASH"], color: "from-rose-600 to-red-950", tag: "LIVE" },
  { id: "chickenroad", name: "Chicken Road", icon: "🐔", cat: ["HOT", "CRASH"], color: "from-orange-500 to-amber-900", tag: "500X" },
  { id: "dragonboat", name: "Dragon Boat", icon: "🐉", cat: ["HOT", "CRASH"], color: "from-red-600 to-amber-900", tag: "RIVER" },
  { id: "ufocrash", name: "UFO Crash", icon: "🛸", cat: ["HOT", "CRASH"], color: "from-indigo-600 to-purple-950", tag: "ALIEN" },
  { id: "speedboat", name: "Speed Boat X", icon: "🚤", cat: ["HOT", "CRASH"], color: "from-sky-600 to-blue-950", tag: "TURBO" },
  { id: "ninjaslice", name: "Ninja Slice", icon: "🥷", cat: ["HOT", "CRASH"], color: "from-rose-700 to-slate-950", tag: "ARCADE" },
  { id: "bingoblitz", name: "Bingo 75 Blitz", icon: "🎱", cat: ["HOT", "CRASH"], color: "from-amber-500 to-purple-950", tag: "25X" },
  { id: "zeppelin", name: "Zeppelin Gold", icon: "🎈", cat: ["HOT", "CRASH"], color: "from-amber-600 to-rose-950", tag: "AIRSHIP" },
  { id: "goalcrash", name: "Goal Crash X", icon: "🥅", cat: ["HOT", "CRASH"], color: "from-emerald-600 to-teal-950", tag: "SHOT" },
  { id: "turbodrift", name: "Turbo Drift", icon: "🏎️", cat: ["HOT", "CRASH"], color: "from-red-600 to-slate-950", tag: "NITRO" },
  { id: "cricketx", name: "Cricket X", icon: "🏏", cat: ["HOT", "CRASH"], color: "from-emerald-600 to-sky-950", tag: "SIXER" },
  { id: "spaceman", name: "Spaceman JetX", icon: "👨‍🚀", cat: ["HOT", "CRASH"], color: "from-purple-600 to-indigo-950", tag: "50% CASH" },
  { id: "mines", name: "Mines Royale", icon: "💣", cat: ["HOT", "CRASH"], color: "from-emerald-600 to-slate-900", tag: "HOT" },
  { id: "gemminer", name: "Gem Miner X", icon: "⛏️", cat: ["HOT", "CRASH"], color: "from-amber-700 to-stone-950", tag: "20X" },
  { id: "bullseye", name: "Bullseye Archery", icon: "🏹", cat: ["HOT", "CRASH"], color: "from-red-600 to-amber-950", tag: "25X" },
  { id: "royalderby", name: "Royal Derby", icon: "🐎", cat: ["HOT", "CRASH"], color: "from-green-700 to-amber-950", tag: "RACE" },
  { id: "goldenshuffle", name: "Cup Shuffle", icon: "🏆", cat: ["HOT", "CRASH"], color: "from-yellow-500 to-amber-950", tag: "2.8X" },
  { id: "oceanking", name: "Ocean King", icon: "🦈", cat: ["HOT", "CRASH"], color: "from-cyan-600 to-blue-950", tag: "FISH" },
  { id: "goldstriker", name: "Gold Striker", icon: "⚽", cat: ["HOT", "CRASH"], color: "from-lime-600 to-emerald-950", tag: "FREEKICK" },
  { id: "cyberpachinko", name: "Cyber Pachinko", icon: "💠", cat: ["HOT", "CRASH"], color: "from-fuchsia-600 to-indigo-950", tag: "25X" },
  { id: "towerlegend", name: "Tower Legend", icon: "🏰", cat: ["HOT", "CRASH"], color: "from-amber-600 to-stone-900", tag: "45X" },
  { id: "penaltyshootout", name: "Penalty Shootout", icon: "👟", cat: ["HOT", "CRASH"], color: "from-green-600 to-emerald-950", tag: "GOAL" },
  { id: "limborocket", name: "Limbo Rocket", icon: "🚀", cat: ["HOT", "CRASH"], color: "from-rose-600 to-indigo-950", tag: "500X" },
  { id: "coinflip", name: "Royal Coin Flip", icon: "🪙", cat: ["HOT", "CRASH"], color: "from-yellow-500 to-amber-900", tag: "30X" },
  { id: "keno80", name: "Keno Lucky", icon: "🔢", cat: ["HOT", "CRASH"], color: "from-indigo-600 to-slate-950", tag: "50X" },
  { id: "wingo", name: "WinGo 30s", icon: "🎨", cat: ["HOT", "CRASH"], color: "from-teal-600 to-emerald-950", tag: "9X" },
  { id: "teenpatti", name: "Teen Patti 20-20", icon: "🂡", cat: ["HOT", "CARDS"], color: "from-rose-700 to-amber-950", tag: "TRAIL" },
  { id: "cardwar", name: "Card War VIP", icon: "⚔️", cat: ["HOT", "CARDS"], color: "from-red-700 to-slate-950", tag: "WAR 2X" },
  { id: "reddog", name: "Red Dog Spread", icon: "🐕", cat: ["HOT", "CARDS"], color: "from-amber-700 to-red-950", tag: "11X" },
  { id: "dominoduel", name: "Domino Duel", icon: "🁣", cat: ["HOT", "CARDS"], color: "from-emerald-700 to-slate-950", tag: "GAPLE" },
  { id: "rummyduel", name: "Rummy Duel", icon: "🂢", cat: ["HOT", "CARDS"], color: "from-teal-700 to-slate-950", tag: "PURE SEQ" },
  { id: "streetcraps", name: "Street Craps", icon: "🎲", cat: ["HOT", "CARDS"], color: "from-emerald-700 to-stone-950", tag: "20X" },
  { id: "blackjack", name: "Blackjack 21", icon: "🂫", cat: ["HOT", "CARDS"], color: "from-emerald-700 to-slate-950", tag: "21 VIP" },
  { id: "poker3card", name: "3-Card Poker", icon: "🂮", cat: ["HOT", "CARDS"], color: "from-blue-700 to-slate-950", tag: "10X" },
  { id: "ludoduel", name: "Ludo Duel", icon: "♟️", cat: ["HOT", "CARDS"], color: "from-red-600 to-yellow-800", tag: "RACE" },
  { id: "sicbo", name: "Sic Bo Triple", icon: "🎯", cat: ["HOT", "CARDS"], color: "from-amber-600 to-stone-950", tag: "30X" },
  { id: "dragontiger", name: "Dragon Tiger", icon: "🐲", cat: ["HOT", "CARDS"], color: "from-red-600 to-amber-950", tag: "LIVE" },
  { id: "andarbahar", name: "Andar Bahar", icon: "🃏", cat: ["HOT", "CARDS"], color: "from-indigo-600 to-purple-950", tag: "DESI" },
  { id: "roulette", name: "Euro Roulette", icon: "🎡", cat: ["HOT", "CARDS"], color: "from-emerald-700 to-slate-950", tag: "35X" },
  { id: "baccarat", name: "Baccarat VIP", icon: "🎴", cat: ["HOT", "CARDS"], color: "from-amber-600 to-red-950", tag: "VIP" },
  { id: "jhandimunda", name: "Jhandi Munda", icon: "👑", cat: ["HOT", "CARDS"], color: "from-orange-600 to-red-950", tag: "15X" },
  { id: "sevenupdown", name: "7 Up Down", icon: "🎰", cat: ["HOT", "CARDS"], color: "from-yellow-500 to-red-950", tag: "5X" },
  { id: "hilocard", name: "Hi-Lo Guess", icon: "🔼", cat: ["HOT", "CARDS"], color: "from-sky-600 to-indigo-950", tag: "STREAK" },
  { id: "anubisgate", name: "Gates of Anubis", icon: "🐺", cat: ["HOT", "SLOT"], color: "from-amber-600 to-stone-950", tag: "500X" },
  { id: "piratechest", name: "Pirate Treasure", icon: "🏴‍☠️", cat: ["HOT", "SLOT"], color: "from-blue-800 to-slate-950", tag: "CHEST" },
  { id: "mahjongways", name: "Mahjong Ways 2", icon: "🀄", cat: ["HOT", "SLOT"], color: "from-emerald-600 to-amber-950", tag: "GOLD" },
  { id: "crazywheel", name: "Crazy Bonus", icon: "🎡", cat: ["HOT", "SLOT"], color: "from-rose-600 to-purple-950", tag: "50X" },
  { id: "sugarrush", name: "Sugar Rush 1000", icon: "🧁", cat: ["HOT", "SLOT"], color: "from-pink-500 to-purple-950", tag: "1000X" },
  { id: "fruitcocktail", name: "Fruit Cocktail", icon: "🍒", cat: ["HOT", "SLOT"], color: "from-red-500 to-amber-900", tag: "25X" },
  { id: "dragonhatch", name: "Dragon Hatch", icon: "🥚", cat: ["HOT", "SLOT"], color: "from-orange-600 to-red-950", tag: "QUEEN" },
  { id: "megawheel", name: "Mega Wheel", icon: "🎪", cat: ["HOT", "SLOT"], color: "from-purple-600 to-pink-950", tag: "50X" },
  { id: "scratchgold", name: "Scratch Gold", icon: "🎫", cat: ["HOT", "SLOT"], color: "from-amber-400 to-yellow-900", tag: "INSTANT" },
  { id: "boxingking", name: "Boxing King", icon: "🥊", cat: ["HOT", "SLOT"], color: "from-red-600 to-slate-950", tag: "KO" },
  { id: "goldenempire", name: "Golden Empire", icon: "🗿", cat: ["HOT", "SLOT"], color: "from-yellow-500 to-amber-950", tag: "AZTEC" },
  { id: "romax", name: "Roma X", icon: "🛡️", cat: ["HOT", "SLOT"], color: "from-orange-600 to-red-950", tag: "BONUS" },
  { id: "crazy777", name: "Crazy 777", icon: "7️⃣", cat: ["HOT", "SLOT"], color: "from-pink-600 to-purple-950", tag: "FAST" },
  { id: "sweetbonanza", name: "Sweet Bonanza 1000", icon: "🍭", cat: ["HOT", "SLOT"], color: "from-fuchsia-500 to-rose-900", tag: "1000X" },
  { id: "zeuslightning", name: "Zeus 1000", icon: "⚡", cat: ["HOT", "SLOT"], color: "from-sky-500 to-indigo-950", tag: "1000X" },
  { id: "moneycoming", name: "Money Coming", icon: "💰", cat: ["HOT", "SLOT"], color: "from-emerald-600 to-red-900", tag: "HOT" },
  { id: "superace", name: "Super Ace Deluxe", icon: "♠️", cat: ["HOT", "CARDS", "SLOT"], color: "from-blue-600 to-indigo-950", tag: "10X" },
  { id: "moneypot", name: "Money Pot Deluxe", icon: "🏺", cat: ["HOT", "SLOT"], color: "from-yellow-500 to-amber-900", tag: "GRAND" },
  { id: "plinkoroyale", name: "Plinko Royale", icon: "🔮", cat: ["HOT", "CRASH", "SLOT"], color: "from-purple-600 to-rose-950", tag: "100X" }
];

// App Account State
let appState = JSON.parse(localStorage.getItem("royal66State")) || {
  isNewAccount: true,
  depositCash: 0,
  bonusCash: 0,
  totalDeposited: 0,
  gullakCash: 0,
  soundEnabled: true,
  checkInDay: 0,
  lastCheckInDate: "",
  cohortGroup: Math.random() < 0.5 ? "A" : "B",
  anchorDeposit: 0,
  roundsPlayed: 0,
  housePool: 500,
  wheelAmount: 985.00,
  wheelSpins: 1,
  wheelLogs: [],
  invitedFriends: 0,
  usedPromoCodes: [],
  bankDetails: { name: "", account: "", ifsc: "" },
  transactions: []
};

let currentCategory = "HOT";
let currentDeviceID = "";
let wheelRotationDeg = 0;

function saveState() {
  localStorage.setItem("royal66State", JSON.stringify(appState));
  renderUI();
}

// ==================== WEB AUDIO SOUND SYSTEM (UPGRADED ARCADE SFX) ====================
let sharedAudioCtx = null;

function getAudioCtx() {
  if (!appState.soundEnabled) return null;
  if (!sharedAudioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) sharedAudioCtx = new AudioContextClass();
  }
  if (sharedAudioCtx && sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function toggleGameSound() {
  appState.soundEnabled = !appState.soundEnabled;
  if (appState.soundEnabled) {
    getAudioCtx();
    playTone(740, 0.08, "triangle", 0.22);
    if (!isGameStageOpen()) startLobbyAmbientLoop();
  } else {
    stopLobbyAmbientLoop();
  }
  saveState();
}

function playNoiseBurst(duration = 0.12, filterFreq = 900, volume = 0.22) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  try {
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.45));
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterFreq, ctx.currentTime);
    filter.Q.setValueAtTime(1.4, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  } catch (e) {}
}

window.playTone = function (freq = 520, duration = 0.08, type = "sine", vol = 0.24) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (type === "sawtooth" && freq <= 160) {
      playNoiseBurst(Math.max(0.18, duration), 380, 0.30);
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(Math.max(110, freq), now);
      osc.frequency.exponentialRampToValueAtTime(42, now + Math.max(0.18, duration));
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.18, duration));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + Math.max(0.18, duration));
      return;
    }

    if (type === "triangle" && freq >= 440) {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + duration * 0.7);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);

      const overOsc = ctx.createOscillator();
      const overGain = ctx.createGain();
      overOsc.type = "sine";
      overOsc.frequency.setValueAtTime(freq * 2, now);
      overGain.gain.setValueAtTime(vol * 0.35, now);
      overGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.65);
      overOsc.connect(overGain);
      overGain.connect(ctx.destination);
      overOsc.start(now);
      overOsc.stop(now + duration * 0.65);
      return;
    }

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  } catch (e) {}
};

window.playWinFanfare = function () {
  if (!appState.soundEnabled) return;
  playNoiseBurst(0.14, 2600, 0.20);
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notes.forEach((f, idx) => {
    setTimeout(() => {
      playTone(f, 0.18, "triangle", 0.26);
    }, idx * 85);
  });
};

// ==================== HOME LOBBY AMBIENT SOUND SYSTEM ====================
let lobbyAmbientTimer = null;
let lobbyNoteStep = 0;
const LOBBY_MELODY_NOTES = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63];

function isGameStageOpen() {
  const stage = document.getElementById("game-stage-screen");
  const loader = document.getElementById("game-loader-screen");
  const stageActive = stage && !stage.classList.contains("hidden");
  const loaderActive = loader && !loader.classList.contains("hidden");
  return Boolean(stageActive || loaderActive);
}

function playLobbyAmbientNote() {
  if (!appState.soundEnabled || isGameStageOpen()) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const freq = LOBBY_MELODY_NOTES[lobbyNoteStep % LOBBY_MELODY_NOTES.length];
    lobbyNoteStep += 1;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.65);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.68);
  } catch (e) {}
}

function startLobbyAmbientLoop() {
  if (lobbyAmbientTimer) return;
  lobbyAmbientTimer = setInterval(() => {
    playLobbyAmbientNote();
  }, 720);
}

function stopLobbyAmbientLoop() {
  if (lobbyAmbientTimer) {
    clearInterval(lobbyAmbientTimer);
    lobbyAmbientTimer = null;
  }
}

document.addEventListener("pointerdown", () => {
  if (appState.soundEnabled && !isGameStageOpen()) {
    getAudioCtx();
    startLobbyAmbientLoop();
  }
}, { passive: true });

// ==================== 1-MOBILE = 1-BONUS HARDWARE LOCK ====================
function generateHardwareDeviceID() {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  ctx.font = "14px Arial";
  ctx.fillText("ROYAL66_DEVICE_LOCK_2026", 2, 2);
  const raw = [
    navigator.userAgent,
    screen.width + "x" + screen.height,
    navigator.hardwareConcurrency || 4,
    canvas.toDataURL().slice(-40)
  ].join("|");

  let hash = 0;
  for (let i = 0; i < raw.length; i++) {
    hash = ((hash << 5) - hash) + raw.charCodeAt(i);
    hash |= 0;
  }
  return "DEV-" + Math.abs(hash).toString(16).toUpperCase().padStart(6, "0").slice(0, 6);
}

function checkDeviceBonusEligibility(deviceId) {
  return new Promise((resolve) => {
    const reg = JSON.parse(localStorage.getItem("royal66_claimed_devices") || "[]");
    if (reg.includes(deviceId)) return resolve(false);
    if (!window.indexedDB) return resolve(true);

    const req = indexedDB.open("Royal66SecurityVault", 1);
    req.onupgradeneeded = (e) => {
      e.target.result.createObjectStore("claimedDevices", { keyPath: "id" });
    };
    req.onsuccess = (e) => {
      const db = e.target.result;
      const getReq = db.transaction("claimedDevices", "readonly").objectStore("claimedDevices").get(deviceId);
      getReq.onsuccess = () => resolve(!getReq.result);
      getReq.onerror = () => resolve(true);
    };
    req.onerror = () => resolve(true);
  });
}

function lockDeviceForBonus(deviceId) {
  const reg = JSON.parse(localStorage.getItem("royal66_claimed_devices") || "[]");
  if (!reg.includes(deviceId)) {
    reg.push(deviceId);
    localStorage.setItem("royal66_claimed_devices", JSON.stringify(reg));
  }
  if (window.indexedDB) {
    const req = indexedDB.open("Royal66SecurityVault", 1);
    req.onsuccess = (e) => {
      const db = e.target.result;
      db.transaction("claimedDevices", "readwrite").objectStore("claimedDevices").put({ id: deviceId, time: Date.now() });
    };
  }
}

async function handleWelcomeBonusWithDeviceLock() {
  currentDeviceID = generateHardwareDeviceID();
  const devEl = document.getElementById("device-id-display");
  const blkEl = document.getElementById("blocked-device-id");
  if (devEl) devEl.innerText = currentDeviceID;
  if (blkEl) blkEl.innerText = currentDeviceID;

  if (!appState.isNewAccount) return;

  const eligible = await checkDeviceBonusEligibility(currentDeviceID);
  appState.isNewAccount = false;

  if (eligible) {
    const bonus = Math.floor(Math.random() * 21) + 10;
    appState.bonusCash += bonus;
    appState.anchorDeposit = bonus;
    appState.transactions.unshift({
      type: "Welcome Bonus",
      amount: bonus,
      status: "Credited",
      info: currentDeviceID,
      date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });
    lockDeviceForBonus(currentDeviceID);
    document.getElementById("random-bonus-amount").innerText = bonus;
    openModal("welcome-modal");
  } else {
    openModal("device-blocked-modal");
  }
  saveState();
}

function createNewAccountOnSamePhone() {
  localStorage.removeItem("royal66State");
  location.reload();
}

// ==================== 7-DAY CHECK-IN & GULLAK CASHBACK ====================
const CHECKIN_REWARDS = [2, 3, 5, 7, 10, 15, 25];

function renderCheckInGrid() {
  const grid = document.getElementById("checkin-days-grid");
  if (!grid) return;
  const todayStr = new Date().toDateString();
  const claimedToday = appState.lastCheckInDate === todayStr;

  grid.innerHTML = CHECKIN_REWARDS.map((amt, idx) => {
    const isDone = idx < appState.checkInDay;
    const isCurrent = idx === appState.checkInDay && !claimedToday;
    return `
      <div class="rounded-xl p-2 border ${isDone ? 'bg-emerald-800/40 border-emerald-400' : (isCurrent ? 'bg-amber-500/30 border-amber-300 animate-pulse' : 'bg-black/40 border-amber-500/20')} ${idx === 6 ? 'col-span-2' : ''}">
        <p class="text-[9px] font-bold text-amber-200">Day ${idx + 1}</p>
        <p class="text-sm font-black text-amber-300 mt-0.5">₹${amt}</p>
        <p class="text-[9px] mt-0.5">${isDone ? '✅' : (isCurrent ? '🎁' : '🔒')}</p>
      </div>
    `;
  }).join("");
}

function claimDailyCheckIn() {
  const todayStr = new Date().toDateString();
  if (appState.lastCheckInDate === todayStr) {
    return alert("Aaj ka Daily Check-In bonus pehle hi claim ho chuka hai!");
  }
  const dayIdx = appState.checkInDay % 7;
  const reward = CHECKIN_REWARDS[dayIdx];
  appState.bonusCash += reward;
  appState.checkInDay = (dayIdx + 1);
  appState.lastCheckInDate = todayStr;
  appState.transactions.unshift({
    type: `Day ${dayIdx + 1} Check-In`,
    amount: reward,
    status: "Credited",
    date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });
  saveState();
  renderCheckInGrid();
  playWinFanfare();
  alert(`Congrats! Day ${dayIdx + 1} Check-In reward ₹${reward} wallet mein add ho gaya!`);
}

function claimGullakCashback() {
  if (appState.gullakCash < 1) {
    return alert("Gullak mein kam se kam ₹1.00 jama hone par aap ise tod kar claim kar sakte hain! Games khelkar Gullak bharein.");
  }
  const amt = +appState.gullakCash.toFixed(2);
  appState.depositCash += amt;
  appState.gullakCash = 0;
  appState.transactions.unshift({
    type: "Gullak Cashback",
    amount: amt,
    status: "Credited",
    date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });
  saveState();
  playWinFanfare();
  alert(`Gullak toot gaya! ₹${amt} seedha aapke withdrawable balance mein add ho gaya.`);
}

// ==================== COHORT & HOUSE POOL ENGINE (ALL 63 GAMES) ====================
window.RoyalEngine = {
  getTotalBalance() {
    return appState.depositCash + appState.bonusCash;
  },

  canAfford(bet) {
    if (bet <= 0) return false;
    if (this.getTotalBalance() < bet) {
      alert("Insufficient Balance! Deposit karke wallet recharge karein.");
      openModal("deposit-modal");
      return false;
    }
    return true;
  },

  placeBet(bet) {
    if (!this.canAfford(bet)) return false;
    if (appState.bonusCash >= bet) {
      appState.bonusCash -= bet;
    } else {
      const rem = bet - appState.bonusCash;
      appState.bonusCash = 0;
      appState.depositCash -= rem;
    }
    const { current } = getVIPStatus();
    appState.gullakCash = +(appState.gullakCash + bet * current.gullakRate).toFixed(2);

    appState.roundsPlayed += 1;
    appState.housePool += bet;
    saveState();
    playTone(340, 0.06, "triangle");
    return true;
  },

  creditWin(winAmount, gameName, showBigBanner = false) {
    if (winAmount <= 0) return;
    const rounded = Math.round(winAmount * 100) / 100;
    appState.depositCash += rounded;
    appState.housePool = Math.max(0, appState.housePool - rounded);
    appState.transactions.unshift({
      type: `${gameName} Win`,
      amount: rounded,
      status: "Credited",
      date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });
    saveState();
    playWinFanfare();

    if (showBigBanner) {
      document.getElementById("bigwin-title").innerText = `${gameName.toUpperCase()} BIG WIN!`;
      document.getElementById("bigwin-amount").innerText = rounded.toFixed(2);
      document.getElementById("bigwin-overlay").classList.remove("hidden");
      setTimeout(() => {
        document.getElementById("bigwin-overlay").classList.add("hidden");
      }, 2200);
    }
  },

  decideOutcome(bet, options = {}) {
    const minMult = options.minMult || 1.3;
    const maxMult = options.maxMult || 3.0;
    const bal = this.getTotalBalance();
    const anchor = Math.max(appState.anchorDeposit || 100, 30);
    const ratio = bal / anchor;
    const round = appState.roundsPlayed;

    let winProb = 0.25;
    let chosenMult = minMult;

    if (appState.cohortGroup === "A") {
      if (round <= 5) {
        winProb = ratio < 0.92 ? 0.68 : (ratio > 1.12 ? 0.20 : 0.45);
        chosenMult = 1.35 + Math.random() * 0.45;
      } else if (round <= 8) {
        winProb = ratio < 1.02 ? 0.72 : 0.25;
        chosenMult = 1.5 + Math.random() * 0.5;
      } else if (round <= 12) {
        if (round === 11 || round === 12) {
          winProb = 0.75;
          chosenMult = Math.min(maxMult, 2.0 + Math.random() * 0.9);
        } else {
          winProb = 0.45;
          chosenMult = 1.3 + Math.random() * 0.35;
        }
      } else {
        winProb = Math.max(0.06, 0.24 - (round - 12) * 0.02);
        chosenMult = 1.2 + Math.random() * 0.3;
      }
    } else {
      if (round <= 4) {
        winProb = ratio < 0.90 ? 0.62 : 0.30;
        chosenMult = 1.3 + Math.random() * 0.4;
      } else {
        winProb = Math.max(0.05, 0.22 - (round - 4) * 0.025);
        chosenMult = 1.15 + Math.random() * 0.3;
      }
    }

    const potentialWin = bet * chosenMult;
    if (potentialWin > appState.housePool * 0.6) {
      winProb = 0.1;
    }

    const isWin = Math.random() < winProb;
    return {
      isWin,
      multiplier: isWin ? Math.round(chosenMult * 100) / 100 : 0,
      winAmount: isWin ? Math.round(bet * chosenMult * 100) / 100 : 0
    };
  }
};

// ==================== LUCKY WHEEL (ALWAYS LANDS ON ₹0-10) ====================
function spinGoldenWheel() {
  if (appState.wheelSpins <= 0) {
    alert("Free spins khatam ho gayi hain! 'Invite friends to get Money' dabakar extra spin payein.");
    return;
  }

  appState.wheelSpins -= 1;
  playTone(480, 0.12, "sine");

  const extraTurns = 360 * 5;
  const targetOffset = 337.5 + (Math.random() * 14 - 7);
  wheelRotationDeg = wheelRotationDeg - (wheelRotationDeg % 360) + extraTurns + targetOffset;

  const rotor = document.getElementById("wheel-rotor");
  rotor.style.transform = `rotate(${wheelRotationDeg}deg)`;

  setTimeout(() => {
    const remainingGap = Math.max(0.5, 999.5 - appState.wheelAmount);
    const rawWin = +(Math.random() * 4.5 + 1.2).toFixed(2);
    const reward = Math.min(rawWin, +(remainingGap * 0.35).toFixed(2));

    appState.wheelAmount = +(appState.wheelAmount + reward).toFixed(2);
    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    appState.wheelLogs.unshift(`• [${timeStr}] Won +₹${reward.toFixed(2)} (Total: ₹${appState.wheelAmount.toFixed(2)})`);

    saveState();
    playWinFanfare();
    alert(`Congrats! Wheel ₹0–10 par ruka aur aapko +₹${reward.toFixed(2)} mile!`);
  }, 3300);
}

function cashOutWheelReward() {
  if (appState.wheelAmount < 1000) {
    const need = (1000 - appState.wheelAmount).toFixed(2);
    alert(`Cash Out unlock karne ke liye ₹1,000.00 zaroori hai. Abhi ₹${need} aur chahiye—doston ko invite karein!`);
    return;
  }
  appState.bonusCash += 1000;
  appState.wheelAmount = 985.00;
  saveState();
  alert("₹1,000.00 aapke ROYAL66 Wallet mein credit ho gaya hai!");
}

// ==================== GAME LOADER (0% -> 100%) ====================
let loaderTimer = null;

function openGame(gameId) {
  stopLobbyAmbientLoop();
  const game = GAMES_LIST.find(g => g.id === gameId) || GAMES_LIST[0];
  document.getElementById("loader-game-icon").innerText = game.icon;
  document.getElementById("loader-game-name").innerText = game.name;
  document.getElementById("loader-progress-bar").style.width = "0%";
  document.getElementById("loader-percent").innerText = "0%";
  document.getElementById("loader-status-text").innerText = "Connecting to ROYAL66 server...";
  document.getElementById("game-loader-screen").classList.remove("hidden");

  let pct = 0;
  clearInterval(loaderTimer);
  loaderTimer = setInterval(() => {
    pct += Math.floor(Math.random() * 18) + 12;
    if (pct >= 100) pct = 100;

    document.getElementById("loader-progress-bar").style.width = `${pct}%`;
    document.getElementById("loader-percent").innerText = `${pct}%`;

    if (pct > 30 && pct <= 65) {
      document.getElementById("loader-status-text").innerText = "Syncing Wallet & Gullak Pool...";
    } else if (pct > 65 && pct < 100) {
      document.getElementById("loader-status-text").innerText = "Loading HD Game Graphics...";
    } else if (pct === 100) {
      clearInterval(loaderTimer);
      setTimeout(() => {
        document.getElementById("game-loader-screen").classList.add("hidden");
        document.getElementById("stage-game-title").innerText = game.name;
        document.getElementById("stage-wallet-balance").innerText = RoyalEngine.getTotalBalance().toFixed(2);
        document.getElementById("game-stage-screen").classList.remove("hidden");
        if (window.mountRoyalGame) window.mountRoyalGame(game.id);
      }, 280);
    }
  }, 130);
}

function exitGameStage() {
  if (window.cleanupRoyalGame) window.cleanupRoyalGame();
  document.getElementById("game-stage-screen").classList.add("hidden");
  if (appState.soundEnabled) startLobbyAmbientLoop();
}

// ==================== UI, VIP, QR DEPOSIT & BANK WITHDRAW ====================
function getVIPStatus() {
  let current = VIP_LEVELS[0];
  let next = VIP_LEVELS[1] || null;
  for (let i = 0; i < VIP_LEVELS.length; i++) {
    if (appState.totalDeposited >= VIP_LEVELS[i].minDeposit) {
      current = VIP_LEVELS[i];
      next = VIP_LEVELS[i + 1] || null;
    }
  }
  return { current, next };
}

function renderUI() {
  const totalBal = RoyalEngine.getTotalBalance();
  document.getElementById("wallet-balance").innerText = totalBal.toFixed(2);
  document.getElementById("profile-balance").innerText = totalBal.toFixed(2);
  document.getElementById("stage-wallet-balance").innerText = totalBal.toFixed(2);
  document.getElementById("profile-withdrawable").innerText = appState.depositCash.toFixed(2);
  document.getElementById("withdrawable-display").innerText = appState.depositCash.toFixed(2);
  document.getElementById("gullak-home-amt").innerText = appState.gullakCash.toFixed(1);
  document.getElementById("gullak-mine-amt").innerText = appState.gullakCash.toFixed(2);
  document.getElementById("invited-count-text").innerText = appState.invitedFriends;

  const soundBtn = document.getElementById("sound-toggle-btn");
  if (soundBtn) soundBtn.innerText = appState.soundEnabled ? "🔊" : "🔇";

  document.getElementById("wheel-amount-display").innerText = appState.wheelAmount.toFixed(2);
  document.getElementById("wheel-spins-left").innerText = appState.wheelSpins;
  document.getElementById("wheel-progress-bar").style.width = `${Math.min(100, (appState.wheelAmount / 1000) * 100)}%`;
  if (appState.wheelLogs.length > 0) {
    document.getElementById("wheel-records").innerHTML = appState.wheelLogs.map(l => `<p class="text-amber-200">${l}</p>`).join("");
  }

  const { current, next } = getVIPStatus();
  document.getElementById("home-vip-pill").innerText = current.name;
  document.getElementById("profile-vip-tag").innerText = current.name;
  document.getElementById("profile-card-vip").innerText = current.name;
  document.getElementById("vip-screen-current").innerText = current.name;
  document.getElementById("vip-weekly-val").innerText = current.weekly > 0 ? `₹${current.weekly} / week` : "₹0 (Unlock VIP 1)";
  document.getElementById("vip-upgrade-val").innerText = current.upgrade > 0 ? `₹${current.upgrade} unlocked` : "₹0 (Unlock VIP 1)";
  document.getElementById("vip-gullak-val").innerText = `${current.gullakLabel} on every bet`;

  if (next) {
    const rem = next.minDeposit - appState.totalDeposited;
    const pct = Math.min(100, (appState.totalDeposited / next.minDeposit) * 100);
    document.getElementById("vip-curr-dep").innerText = appState.totalDeposited;
    document.getElementById("vip-next-target").innerText = next.minDeposit;
    document.getElementById("vip-screen-bar").style.width = `${pct}%`;
    document.getElementById("profile-vip-hint").innerText = `Upgrade to ${next.name} with ₹${rem}`;
    document.getElementById("profile-vip-bar").style.width = `${pct}%`;
  } else {
    document.getElementById("vip-screen-bar").style.width = "100%";
    document.getElementById("profile-vip-hint").innerText = "Max VIP Unlocked!";
    document.getElementById("profile-vip-bar").style.width = "100%";
  }

  document.getElementById("vip-cards-scroller").innerHTML = VIP_LEVELS.map(v => {
    const unlocked = appState.totalDeposited >= v.minDeposit;
    return `
      <div class="min-w-[130px] rounded-xl p-3 border ${unlocked ? 'bg-gradient-to-b from-amber-500/30 to-[#3d0a0e] border-amber-400' : 'bg-[#2b0608] border-amber-500/20 opacity-70'}">
        <div class="flex justify-between items-center">
          <span class="font-black text-sm text-amber-300">${v.name}</span>
          <span class="text-xs">${unlocked ? '✅' : '🔒'}</span>
        </div>
        <p class="text-[10px] text-amber-100/80 mt-2">Total Deposit</p>
        <p class="text-xs font-extrabold text-white">₹${v.minDeposit}</p>
      </div>
    `;
  }).join("");

  if (appState.bankDetails.account) {
    document.getElementById("bank-name").value = appState.bankDetails.name;
    document.getElementById("bank-account").value = appState.bankDetails.account;
    document.getElementById("bank-ifsc").value = appState.bankDetails.ifsc;
  }

  const txEl = document.getElementById("transaction-list");
  if (appState.transactions.length > 0) {
    txEl.innerHTML = appState.transactions.map(tx => `
      <div class="bg-[#3d0a0e] border border-amber-500/20 p-3 rounded-xl flex justify-between items-center">
        <div>
          <p class="font-bold text-amber-100">${tx.type}</p>
          <p class="text-[10px] text-amber-200/60">${tx.date} ${tx.info ? `• ${tx.info}` : ""}</p>
        </div>
        <div class="text-right">
          <p class="font-black ${tx.type.includes("Withdraw") ? "text-rose-400" : "text-emerald-400"}">
            ${tx.type.includes("Withdraw") ? "-" : "+"}₹${tx.amount}
          </p>
          <span class="text-[10px] text-amber-300">${tx.status}</span>
        </div>
      </div>
    `).join("");
  }

  renderGamesGrid();
}

function filterGames(cat) {
  currentCategory = cat;
  ["HOT", "SLOT", "CRASH", "CARDS"].forEach(c => {
    const btn = document.getElementById(`cat-${c}`);
    if (btn) {
      btn.classList.toggle("active-cat", c === cat);
      btn.classList.toggle("inactive-cat", c !== cat);
    }
  });
  renderGamesGrid();
}

function renderGamesGrid() {
  const grid = document.getElementById("games-grid");
  if (!grid) return;
  const filtered = GAMES_LIST.filter(g => g.cat.includes(currentCategory));
  grid.innerHTML = filtered.map(g => `
    <div onclick="openGame('${g.id}')" class="rounded-xl bg-gradient-to-b ${g.color} border border-amber-400/40 p-2 flex flex-col items-center justify-between aspect-square relative overflow-hidden cursor-pointer active:scale-95 transition shadow">
      ${g.tag ? `<span class="absolute top-1 right-1 bg-amber-400 text-[#240406] text-[8px] font-black px-1.5 rounded">${g.tag}</span>` : ""}
      <div class="flex-1 flex items-center justify-center text-3xl drop-shadow">${g.icon}</div>
      <p class="text-[9px] font-extrabold text-center text-white leading-tight truncate w-full bg-black/45 py-0.5 px-1 rounded">
        ${g.name}
      </p>
    </div>
  `).join("");
}

function getActiveUpiId() {
  const cfg = JSON.parse(localStorage.getItem("royal66_admin_config") || "{}");
  return cfg.upiId || MERCHANT_UPI_ID;
}

function sendOwnerTelegramAlert(messageText) {
  const cfg = JSON.parse(localStorage.getItem("royal66_admin_config") || "{}");
  if (!cfg.tgToken || !cfg.tgChatId) return;

  const url = `https://api.telegram.org/bot${cfg.tgToken}/sendMessage`;
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: cfg.tgChatId,
      text: messageText
    })
  }).catch(() => {});
}

function setDepositAmount(amt) {
  document.getElementById("deposit-amount-input").value = amt;
  updateQRCode();
}

function updateQRCode() {
  const amt = parseFloat(document.getElementById("deposit-amount-input").value) || 100;
  document.getElementById("qr-display-amount").innerText = amt;
  const upiString = `upi://pay?pa=${getActiveUpiId()}&pn=${encodeURIComponent(MERCHANT_NAME)}&am=${amt}&cu=INR`;
  document.getElementById("upi-qr-image").src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiString)}`;
}

// Sirf server/payment-gateway se verified confirmation aane par hi auto-credit hoga
function autoCreditVerifiedDeposit({ reqId, utr, amount, isVerifiedFromBackend = false }) {
  if (!isVerifiedFromBackend) return false;
  const numAmt = Number(amount);
  if (!/^\d{12}$/.test(utr) || !Number.isFinite(numAmt) || numAmt < 100) return false;

  appState.depositCash += numAmt;
  appState.totalDeposited += numAmt;
  appState.anchorDeposit = numAmt;
  appState.roundsPlayed = 0;

  const existingTx = reqId ? appState.transactions.find(t => t.reqId === reqId) : null;
  if (existingTx) {
    existingTx.status = "Credited";
  } else {
    appState.transactions.unshift({
      reqId: reqId || ("DEP-" + Date.now()),
      type: "UPI Deposit",
      amount: numAmt,
      status: "Credited",
      info: `UTR: ${utr}`,
      date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });
  }

  saveState();
  playWinFanfare();
  return true;
}

// Fake UTR daalne par ₹0 add hoga; bina verified payment/gateway proof ke balance add nahi hoga
function submitDepositRequest() {
  const amt = parseFloat(document.getElementById("deposit-amount-input").value);
  const utr = document.getElementById("deposit-utr-input").value.trim();
  if (!amt || amt < 100) return alert("Minimum deposit ₹100 hai.");

  if (!/^\d{12}$/.test(utr)) {
    return alert("Sahi 12-digit numeric UTR number dalein (sirf 12 numbers). Galat UTR par ₹0 add hoga.");
  }

  const ledger = JSON.parse(localStorage.getItem("royal66_admin_ledger") || '{"deposits":[],"withdrawals":[]}');
  const alreadyUsed = ledger.deposits.some(d => d.utr === utr);
  if (alreadyUsed) {
    return alert("Ye UTR pehle hi use ho chuka hai! Naya payment UTR dalein.");
  }

  if (!currentDeviceID) currentDeviceID = generateHardwareDeviceID();
  const reqId = "DEP-" + Date.now();
  const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  ledger.deposits.unshift({
    id: reqId,
    deviceId: currentDeviceID,
    amount: amt,
    utr,
    status: "Unverified",
    applied: false,
    date: timeStr
  });
  localStorage.setItem("royal66_admin_ledger", JSON.stringify(ledger));

  appState.transactions.unshift({
    reqId,
    type: "UPI Deposit",
    amount: amt,
    status: "Pending Verification",
    info: `UTR: ${utr}`,
    date: timeStr
  });

  sendOwnerTelegramAlert(
    `🔔 ROYAL66 DEPOSIT REQUEST (UNVERIFIED)\nAmount: ₹${amt}\nUTR: ${utr}\nDevice: ${currentDeviceID}\nTime: ${timeStr}`
  );

  document.getElementById("deposit-utr-input").value = "";
  closeModal("deposit-modal");
  saveState();
  playTone(520, 0.08, "triangle", 0.22);
  alert("Request bhej di gayi hai! Jab tak asli payment verify nahi hoga, game mein ₹0 add rahega.");
}

// Withdrawal approval aapke (admin) haath mein rahega
function submitWithdrawRequest() {
  const name = document.getElementById("bank-name").value.trim();
  const account = document.getElementById("bank-account").value.trim();
  const ifsc = document.getElementById("bank-ifsc").value.trim().toUpperCase();
  const amt = parseFloat(document.getElementById("withdraw-amount").value);

  if (!name || !account || !ifsc) return alert("Poori bank details (Name, Account, IFSC) bharein.");
  if (!amt || amt < 200) return alert("Minimum withdrawal ₹200 hai.");
  if (amt > appState.depositCash) return alert("Insufficient withdrawable balance!");

  if (!currentDeviceID) currentDeviceID = generateHardwareDeviceID();
  const reqId = "WTH-" + Date.now();
  const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  appState.bankDetails = { name, account, ifsc };
  appState.depositCash -= amt;

  const ledger = JSON.parse(localStorage.getItem("royal66_admin_ledger") || '{"deposits":[],"withdrawals":[]}');
  ledger.withdrawals.unshift({
    id: reqId,
    deviceId: currentDeviceID,
    name,
    account,
    ifsc,
    amount: amt,
    status: "Pending",
    applied: false,
    date: timeStr
  });
  localStorage.setItem("royal66_admin_ledger", JSON.stringify(ledger));

  appState.transactions.unshift({
    reqId,
    type: "Bank Withdraw",
    amount: amt,
    status: "Pending Approval",
    info: `A/C: ****${account.slice(-4)}`,
    date: timeStr
  });

  sendOwnerTelegramAlert(
    `📤 ROYAL66 WITHDRAW APPROVAL NEEDED!\nAmount: ₹${amt}\nName: ${name}\nA/C: ${account} (${ifsc})\nDevice: ${currentDeviceID}`
  );

  document.getElementById("withdraw-amount").value = "";
  closeModal("withdraw-modal");
  saveState();
  alert("Withdrawal request submit ho gayi hai! Admin approval ke baad process hogi.");
}

function syncAdminDecisions() {
  if (!currentDeviceID) currentDeviceID = generateHardwareDeviceID();
  const ledger = JSON.parse(localStorage.getItem("royal66_admin_ledger") || '{"deposits":[],"withdrawals":[]}');
  let changed = false;

  ledger.deposits.forEach(d => {
    if (d.deviceId === currentDeviceID && !d.applied && (d.status === "Genuine" || d.status === "Approved" || d.status === "Credited" || d.status === "Fake" || d.status === "Rejected")) {
      d.applied = true;
      changed = true;
      const tx = appState.transactions.find(t => t.reqId === d.id);

      if (d.status === "Genuine" || d.status === "Approved" || d.status === "Credited") {
        autoCreditVerifiedDeposit({
          reqId: d.id,
          utr: d.utr,
          amount: d.amount,
          isVerifiedFromBackend: Boolean(d.verified === true)
        });
        if (!d.verified && tx) tx.status = "Needs Payment Verification";
      } else {
        d.status = "Rejected";
        if (tx) tx.status = "Rejected (Fake UTR)";
      }
    }
  });

  ledger.withdrawals.forEach(w => {
    if (w.deviceId === currentDeviceID && w.status !== "Pending" && !w.applied) {
      w.applied = true;
      changed = true;
      const tx = appState.transactions.find(t => t.reqId === w.id);
      if (tx) tx.status = w.status === "Paid" || w.status === "Approved" ? "Paid" : "Rejected (Refunded)";

      if (w.status === "Rejected") {
        appState.depositCash += w.amount;
      }
    }
  });

  if (changed) {
    localStorage.setItem("royal66_admin_ledger", JSON.stringify(ledger));
    saveState();
  }
}

window.addEventListener("storage", () => {
  const latest = JSON.parse(localStorage.getItem("royal66State") || "null");
  if (latest) appState = latest;
  syncAdminDecisions();
  renderUI();
});

function redeemPromoCode() {
  const code = document.getElementById("promo-code-input").value.trim().toUpperCase();
  if (!code) return alert("Promo code dalein.");
  if (appState.usedPromoCodes.includes(code)) return alert("Ye code pehle hi claim ho chuka hai.");

  if (code === "ROYAL66VIP" || code === "BONUS50") {
    const reward = code === "ROYAL66VIP" ? 25 : 50;
    appState.bonusCash += reward;
    appState.usedPromoCodes.push(code);
    appState.transactions.unshift({
      type: `Promo (${code})`,
      amount: reward,
      status: "Credited",
      date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });
    document.getElementById("promo-code-input").value = "";
    saveState();
    playWinFanfare();
    alert(`Congrats! ₹${reward} bonus credit ho gaya.`);
  } else {
    alert("Invalid Promo Code! Test ke liye ROYAL66VIP dalein.");
  }
}

function copyInviteCode() {
  const link = `${window.location.origin}/index.html?ref=R66WIN`;
  navigator.clipboard.writeText(link);
  alert("ROYAL66 Referral Link copy ho gaya: " + link);
}

function shareReferral(platform) {
  appState.invitedFriends += 1;
  appState.wheelSpins += 1;
  saveState();
  alert(`${platform} share link ready! Aapko +1 Free Lucky Wheel Spin mila hai.`);
}

function switchScreen(name) {
  ["home", "vip", "promo", "earn", "mine"].forEach(s => {
    document.getElementById(`screen-${s}`).classList.add("hidden");
  });
  document.getElementById(`screen-${name}`).classList.remove("hidden");
  document.getElementById("main-header").style.display = name === "home" ? "flex" : "none";

  ["home", "promo", "earn", "mine"].forEach(n => {
    const btn = document.getElementById(`nav-${n}`);
    btn.classList.toggle("text-amber-400", n === name);
    btn.classList.toggle("text-amber-200/60", n !== name);
  });
}

function openModal(id) {
  if (id === "deposit-modal") updateQRCode();
  if (id === "checkin-modal") renderCheckInGrid();
  if (id === "poster-modal") {
    const refUrl = `${window.location.origin}/index.html?ref=R66WIN`;
    document.getElementById("poster-qr-img").src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(refUrl)}`;
  }
  document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

let headerSeconds = 2 * 3600 + 31 * 60 + 16;
setInterval(() => {
  if (headerSeconds > 0) headerSeconds--;
  const h = String(Math.floor(headerSeconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((headerSeconds % 3600) / 60)).padStart(2, "0");
  const s = String(headerSeconds % 60).padStart(2, "0");
  const timerEl = document.getElementById("header-timer");
  if (timerEl) timerEl.innerText = `${h}:${m}:${s}`;
}, 1000);

function startRoyalApp() {
  renderGamesGrid();
  renderUI();
  handleWelcomeBonusWithDeviceLock().then(() => {
    syncAdminDecisions();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startRoyalApp);
} else {
  startRoyalApp();
}