// Exact Bet Steps: 1, 2, 3, 5, 7, 10, 15, 20, 25, 30, 40
const BET_STEPS = [1, 2, 3, 5, 7, 10, 15, 20, 25, 30, 40];
let currentBet = 5;
let activeRafId = null;
let activeTimers = [];

function registerTimer(id) {
  activeTimers.push(id);
  return id;
}

window.cleanupRoyalGame = function () {
  if (activeRafId) {
    cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }
  activeTimers.forEach(id => {
    clearInterval(id);
    clearTimeout(id);
  });
  activeTimers = [];
};

function spawnCoinBurst(count = 16) {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight * 0.42;
  for (let i = 0; i < count; i++) {
    const coin = document.createElement("div");
    coin.className = "coin-particle";
    coin.innerText = i % 3 === 0 ? "💎" : "🪙";
    const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
    const dist = 70 + Math.random() * 120;
    coin.style.left = `${cx}px`;
    coin.style.top = `${cy}px`;
    coin.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    coin.style.setProperty("--dy", `${Math.sin(angle) * dist - 40}px`);
    document.body.appendChild(coin);
    setTimeout(() => coin.remove(), 980);
  }
}

function drawCoreRoundRect(ctx, x, y, w, h, r) {
  if (typeof ctx.roundRect === "function") {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    return;
  }
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function selectBetChip(val) {
  currentBet = val;
  document.querySelectorAll(".bet-val-display").forEach(el => (el.innerText = currentBet));
  document.querySelectorAll(".bet-chip-btn").forEach(btn => {
    const chipVal = Number(btn.dataset.val);
    if (chipVal === currentBet) {
      btn.className = "bet-chip-btn shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-black gold-gradient text-[#240406] border border-white shadow";
    } else {
      btn.className = "bet-chip-btn shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-black/60 text-amber-200 border border-amber-500/30";
    }
  });
  if (typeof playTone === "function") playTone(640, 0.04, "sine");
}

function stepBet(dir) {
  let idx = BET_STEPS.indexOf(currentBet);
  if (idx === -1) idx = 3;
  idx = Math.max(0, Math.min(BET_STEPS.length - 1, idx + dir));
  selectBetChip(BET_STEPS[idx]);
}

function renderBetBarHTML(actionBtnHTML, extraLeftHTML = "") {
  return `
    <div class="bg-[#260507] border border-amber-400/40 rounded-2xl p-2.5 space-y-2 shrink-0 shadow-xl">
      <div class="flex items-center gap-1.5 overflow-x-auto bet-chips-scroll pb-0.5">
        ${BET_STEPS.map(v => `
          <button data-val="${v}" onclick="selectBetChip(${v})" class="bet-chip-btn shrink-0 px-2.5 py-1 rounded-lg text-[11px] ${v === currentBet ? 'font-black gold-gradient text-[#240406] border border-white shadow' : 'font-bold bg-black/60 text-amber-200 border border-amber-500/30'}">
            ₹${v}
          </button>
        `).join("")}
      </div>

      <div class="flex items-center justify-between gap-2">
        ${extraLeftHTML}
        <div class="flex items-center gap-1.5 bg-black/60 px-2 py-1.5 rounded-xl border border-amber-500/35">
          <button onclick="stepBet(-1)" class="w-6 h-6 rounded-lg bg-amber-500/20 font-black text-amber-300 active:scale-90">-</button>
          <span class="text-xs font-black text-amber-300 min-w-[34px] text-center">₹<span class="bet-val-display">${currentBet}</span></span>
          <button onclick="stepBet(1)" class="w-6 h-6 rounded-lg bg-amber-500/20 font-black text-amber-300 active:scale-90">+</button>
        </div>
        ${actionBtnHTML}
      </div>
    </div>
  `;
}

window.mountRoyalGame = function (gameId) {
  cleanupRoyalGame();
  const container = document.getElementById("stage-game-canvas");
  if (!container) return;

  if (gameId === "fortunegems") renderFortuneGems(container);
  else if (gameId === "moneycoming") renderMoneyComing(container);
  else if (gameId === "superace") renderSuperAce(container);
  else if (gameId === "moneypot") renderMoneyPot(container);
  else if (gameId === "aviator") renderAviator(container);
  else if (gameId === "chickenroad") renderChickenRoad(container);
  else if (gameId === "plinkoroyale") renderPlinkoRoyale(container);
  else if (gameId === "mines") renderMinesRoyale(container);
  else if (gameId === "dragontiger") renderDragonTiger(container);
  else if (gameId === "andarbahar") renderAndarBahar(container);
  else if (gameId === "sevenupdown") renderSevenUpDown(container);
  else if (gameId === "wingo") renderWinGo(container);
  else if (gameId === "zeuslightning") renderZeusLightning(container);
};

// ==================== 1. FORTUNE GEMS 500 (FULL ADVANCE EDITION) ====================
function renderFortuneGems(el) {
  const BET_OPTIONS = [1, 2, 3, 5, 8, 10, 20, 50, 100, 200, 300, 400, 500, 700, 1000];
  const NUDGE_MULTS = [1, 2, 3, 5, 10, 15, 20, 50, 100, 500];
  const SYMBOLS = [
    { id: "RUBY", glyph: "♦️", label: "RUBY", color: "text-rose-400", mult: 4.5, gemBg: "from-rose-600/35 to-red-950/80 border-rose-400/60" },
    { id: "SAPPHIRE", glyph: "🔷", label: "BLUE", color: "text-sky-300", mult: 3.5, gemBg: "from-sky-500/35 to-blue-950/80 border-sky-400/60" },
    { id: "EMERALD", glyph: "💚", label: "GREEN", color: "text-emerald-300", mult: 2.8, gemBg: "from-emerald-500/35 to-emerald-950/80 border-emerald-400/60" },
    { id: "A", glyph: "A", label: "ACE", color: "text-amber-300", mult: 1.8, gemBg: "from-amber-900/45 to-black/75 border-amber-500/40" },
    { id: "K", glyph: "K", label: "KING", color: "text-amber-200", mult: 1.5, gemBg: "from-amber-900/40 to-black/75 border-amber-500/35" },
    { id: "Q", glyph: "Q", label: "QUEEN", color: "text-orange-200", mult: 1.3, gemBg: "from-orange-950/45 to-black/75 border-amber-500/30" },
    { id: "J", glyph: "J", label: "JACK", color: "text-yellow-100", mult: 1.1, gemBg: "from-stone-900/60 to-black/80 border-amber-500/25" }
  ];

  let fgBet = typeof currentBet === "number" && currentBet > 0 ? currentBet : 3;
  let extraBetMode = "OFF";
  let turboSpin = false;
  let autoSpinActive = false;
  let spinning = false;
  let drawerOpen = false;
  let nudgeOffset = 0;
  let reelMults = [10, 500, 100];
  let grid = [
    [SYMBOLS[0], SYMBOLS[2], SYMBOLS[1]],
    [SYMBOLS[1], SYMBOLS[0], SYMBOLS[0]],
    [SYMBOLS[4], SYMBOLS[0], SYMBOLS[1]]
  ];
  let lastWinAmount = 0;
  let lastTxId = "23470-0064708-11900540";

  function getEffectiveBet() {
    if (extraBetMode === "1.5X") return +(fgBet * 1.5).toFixed(2);
    if (extraBetMode === "8X") return +(fgBet * 8).toFixed(2);
    return fgBet;
  }

  function fgTimer(id) {
    return typeof registerTimer === "function" ? registerTimer(id) : id;
  }

  function fgBursts(n) {
    if (typeof spawnCoinBurst === "function") spawnCoinBurst(n);
  }

  function fgSound(f, d, t = "triangle", v = 0.22) {
    if (typeof window.playTone === "function") window.playTone(f, d, t, v);
  }

  function formatBal() {
    if (window.RoyalEngine && typeof RoyalEngine.getTotalBalance === "function") {
      return RoyalEngine.getTotalBalance().toFixed(2);
    }
    const elBal = document.getElementById("wallet-balance");
    return elBal ? parseFloat(elBal.innerText || "0").toFixed(2) : "0.00";
  }

  el.innerHTML = `
    <div class="relative rounded-2xl overflow-hidden border-2 border-amber-400/70 shadow-2xl select-none bg-gradient-to-b from-sky-500 via-amber-200/40 to-[#5c1d07] flex flex-col justify-between min-h-[540px]">

      <div class="relative h-36 overflow-hidden shrink-0">
        <div class="absolute inset-0 bg-gradient-to-b from-sky-600/85 via-amber-100/60 to-amber-700/70"></div>
        <div class="absolute -left-5 -top-3 text-5xl opacity-90 pointer-events-none">🌿</div>
        <div class="absolute -right-5 -top-3 text-5xl opacity-90 pointer-events-none">🌿</div>
        <div class="absolute left-3 top-14 text-3xl opacity-80 pointer-events-none">🌳</div>
        <div class="absolute right-3 top-14 text-3xl opacity-80 pointer-events-none">🌳</div>

        <div class="absolute inset-x-0 bottom-0 flex flex-col items-center pointer-events-none">
          <div class="w-12 h-4 bg-amber-300/80 rounded-t-full border border-amber-100/70"></div>
          <div class="w-20 h-4 bg-amber-400/75 rounded-t-md border-t border-amber-100/60"></div>
          <div class="w-28 h-5 bg-amber-500/70 rounded-t-md border-t border-amber-100/50"></div>
          <div class="w-36 h-8 bg-[#6b2d10]/85 border-t border-amber-300/60 flex items-center justify-center">
            <span class="text-[9px] font-black tracking-[0.25em] text-amber-200/90">ROYAL TEMPLE</span>
          </div>
        </div>

        <div class="absolute left-2 top-2 z-20 flex items-start gap-1.5">
          <button type="button" onclick="window.__fgToggleDrawer()" class="bg-[#3a1204]/90 border border-amber-400/70 text-amber-300 font-black text-[10px] px-2 py-1.5 rounded-r-xl shadow">
            ${drawerOpen ? "&lsaquo;" : "R66"}
          </button>
          <div id="fg-drawer-menu" class="${drawerOpen ? "flex" : "hidden"} flex-col gap-1 bg-[#240902]/95 border border-amber-400/50 p-1.5 rounded-xl shadow-xl text-[9px] font-bold text-amber-100">
            <button type="button" onclick="window.__fgDrawerNotice('Backpack: Special cards & rewards synced!')" class="px-2 py-1 rounded bg-amber-950/70 hover:bg-amber-800/60 text-left">🎒 Backpack</button>
            <button type="button" onclick="window.__fgDrawerNotice('Mission: Play rounds to boost Gullak & VIP!')" class="px-2 py-1 rounded bg-amber-950/70 hover:bg-amber-800/60 text-left">🎯 Mission</button>
            <button type="button" onclick="window.__fgDrawerNotice('WIN MORE: Extra Bet unlocks higher multipliers!')" class="px-2 py-1 rounded bg-amber-950/70 hover:bg-amber-800/60 text-left">🏆 WIN MORE</button>
            <button type="button" onclick="window.__fgDrawerNotice('Bell: 500X & EX NUDGE active on Reel 4!')" class="px-2 py-1 rounded bg-amber-950/70 hover:bg-amber-800/60 text-left">🔔 Alerts</button>
          </div>
        </div>

        <div class="relative z-10 pt-2 text-center pointer-events-none">
          <span class="inline-block bg-black/45 border border-amber-300/50 text-amber-200 text-[9px] font-extrabold tracking-widest px-2.5 py-0.5 rounded-full uppercase">
            Volatility: 🌶️
          </span>
          <h2 class="text-xl font-black tracking-wide text-amber-200 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] leading-tight mt-0.5">
            FORTUNE GEMS <span class="text-amber-400">500</span>
          </h2>
        </div>
      </div>

      <div class="px-2.5 -mt-2 relative z-20 flex items-center justify-between gap-2">
        <button type="button" onclick="window.__fgOpenExtraBet()" class="flex items-center gap-1.5 bg-gradient-to-r from-[#4a1406] to-[#2b0902] border border-amber-400/80 rounded-full px-2.5 py-1 shadow-lg active:scale-95 transition">
          <span class="bg-amber-400 text-[#240406] font-black text-[9px] px-1.5 py-0.5 rounded-full">EX</span>
          <span class="text-[10px] font-extrabold text-amber-200">Extra Bets</span>
          <span id="fg-extrabet-pill" class="text-[9px] font-black px-1.5 py-0.5 rounded-full ${extraBetMode === "OFF" ? "bg-black/60 text-rose-300 border border-rose-400/40" : "bg-emerald-500 text-slate-950"}">
            ${extraBetMode}
          </span>
        </button>

        <div id="fg-banner-msg" class="text-[10px] font-extrabold text-amber-100 bg-black/45 border border-amber-400/30 rounded-full px-2.5 py-1 truncate max-w-[195px]">
          Match 3+ &amp; hit Reel 4 Multiplier!
        </div>
      </div>

      <div class="mx-2.5 my-2 rounded-2xl bg-gradient-to-b from-amber-400 via-amber-600 to-amber-800 p-1.5 shadow-[0_0_24px_rgba(251,191,36,0.35)]">
        <div class="rounded-xl bg-[#2a0c04] p-2 border border-amber-200/50">
          <div class="grid grid-cols-4 gap-1.5 items-stretch">
            <div id="fg-main-grid" class="col-span-3 grid grid-cols-3 gap-1.5"></div>

            <div class="col-span-1 flex flex-col justify-between bg-gradient-to-b from-[#451506] via-[#260902] to-[#451506] border-2 border-amber-400/80 rounded-xl p-1 relative overflow-hidden">
              <div class="text-center bg-gradient-to-r from-amber-400 to-yellow-200 text-[#240406] font-black text-[8px] leading-tight py-0.5 rounded shadow">
                EX NUDGE
              </div>
              <div id="fg-mult-col" class="flex-1 flex flex-col justify-between py-1 gap-1"></div>
              <div id="fg-nudge-badge" class="text-center text-[8px] font-black text-emerald-300 bg-black/50 rounded py-0.5">
                NUDGE READY
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mx-2.5 mb-1.5 bg-black/55 border border-amber-500/40 rounded-xl px-3 py-1.5 flex items-center justify-between">
        <span class="text-[10px] font-black uppercase tracking-wider text-amber-200/80">WIN</span>
        <span id="fg-win-display" class="text-base font-black text-amber-300">₹${lastWinAmount.toFixed(2)}</span>
      </div>

      <div class="bg-[#240702]/95 border-t border-amber-400/40 px-2.5 pt-2 pb-2.5 space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="window.__fgDrawerNotice('Settings: Tap Turbo or Extra Bets anytime.')" class="w-9 h-9 rounded-full bg-black/50 border border-amber-400/40 flex items-center justify-center text-sm active:scale-95">
              ⚙️
            </button>
            <button type="button" onclick="window.__fgOpenBetSheet()" class="bg-black/60 hover:bg-black/75 border border-amber-400/50 rounded-xl px-2.5 py-1.5 text-left active:scale-95 transition">
              <span class="block text-[9px] text-amber-200/70 font-bold leading-none">Bet</span>
              <span id="fg-bet-val" class="text-xs font-black text-amber-300">₹${getEffectiveBet()}</span>
            </button>
          </div>

          <div class="relative flex items-center justify-center -mt-3">
            <button id="fg-spin-btn" type="button" onclick="window.__fgSpinOnce()" class="w-16 h-16 rounded-full gold-gradient border-4 border-amber-100 shadow-[0_0_20px_rgba(251,191,36,0.75)] flex flex-col items-center justify-center text-[#240406] font-black active:scale-95 transition">
              <span class="text-xl leading-none">⟳</span>
              <span class="text-[8px] tracking-wider uppercase mt-0.5">SPIN</span>
            </button>
          </div>

          <div class="flex items-center gap-1.5">
            <button id="fg-auto-btn" type="button" onclick="window.__fgToggleAuto()" class="w-9 h-9 rounded-full bg-black/50 border border-amber-400/40 flex items-center justify-center text-xs font-black text-amber-200 active:scale-95">
              ▶
            </button>
            <button id="fg-turbo-btn" type="button" onclick="window.__fgToggleTurbo()" class="w-9 h-9 rounded-full ${turboSpin ? "bg-amber-400 text-[#240406] border-amber-100" : "bg-black/50 text-amber-300 border-amber-400/40"} border flex items-center justify-center text-sm font-black active:scale-95">
              ⚡
            </button>
          </div>
        </div>

        <div class="flex items-center justify-between text-[10px] font-bold text-amber-200/85 px-1">
          <div class="flex items-center gap-2">
            <span class="bg-amber-500/20 border border-amber-400/30 text-amber-300 px-1.5 py-0.5 rounded text-[9px] font-black">LV0</span>
            <span>Balance <strong id="fg-bal-val" class="text-amber-300">₹${formatBal()}</strong></span>
          </div>
          <span id="fg-turbo-hint" class="text-[9px] text-amber-100/70">${turboSpin ? "Turbo ON" : "Press turbo spin"}</span>
        </div>

        <div class="text-[8px] font-mono text-amber-200/45 text-right px-1">
          Transaction <span id="fg-tx-id">${lastTxId}</span>
        </div>
      </div>

      <div id="fg-extrabet-modal" class="hidden absolute inset-0 z-30 bg-black/80 backdrop-blur-[2px] flex items-center justify-center p-3">
        <div class="w-full max-w-xs rounded-2xl bg-gradient-to-b from-[#4a1806] to-[#230902] border-2 border-amber-400 p-3.5 space-y-3 shadow-2xl">
          <div class="flex items-center justify-between border-b border-amber-400/30 pb-2">
            <h3 class="text-sm font-black gold-text uppercase tracking-wider">EX EXTRA BET</h3>
            <button type="button" onclick="window.__fgCloseModals()" class="text-amber-200 text-xl leading-none">&times;</button>
          </div>

          <div class="grid grid-cols-2 gap-2 text-center">
            <button id="fg-mode-15x" type="button" onclick="window.__fgSelectExtraMode('1.5X')" class="rounded-xl p-2 border text-left transition ${extraBetMode === "1.5X" ? "bg-amber-500/30 border-amber-300" : "bg-black/45 border-amber-500/30"}">
              <p class="text-[10px] text-amber-100/85 leading-snug">Bet 1.5x for 2x or higher win multiplier &amp; higher chances.</p>
              <div class="mt-2 py-1 rounded-lg bg-amber-400 text-[#240406] font-black text-xs text-center">1.5X</div>
            </button>

            <button id="fg-mode-8x" type="button" onclick="window.__fgSelectExtraMode('8X')" class="rounded-xl p-2 border text-left transition ${extraBetMode === "8X" ? "bg-amber-500/30 border-amber-300" : "bg-black/45 border-amber-500/30"}">
              <p class="text-[10px] text-amber-100/85 leading-snug">Bet 8x for 10x or higher win multiplier &amp; higher chances.</p>
              <div class="mt-2 py-1 rounded-lg bg-amber-400 text-[#240406] font-black text-xs text-center">8X</div>
            </button>
          </div>

          <div class="flex items-center justify-center gap-3 bg-black/50 rounded-xl py-2 border border-amber-500/30">
            <button type="button" onclick="window.__fgStepBaseBet(-1)" class="w-7 h-7 rounded-lg bg-amber-950 border border-amber-400/50 text-amber-300 font-black">-</button>
            <div class="text-center">
              <span class="block text-[9px] text-amber-200/70 uppercase">Base Bet</span>
              <span id="fg-modal-base-bet" class="text-xs font-black text-amber-300">₹${fgBet}</span>
            </div>
            <button type="button" onclick="window.__fgStepBaseBet(1)" class="w-7 h-7 rounded-lg bg-amber-950 border border-amber-400/50 text-amber-300 font-black">+</button>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="window.__fgSelectExtraMode('OFF')" class="py-2 rounded-xl bg-black/50 border border-amber-500/30 text-amber-200 font-bold text-xs">
              Reset (OFF)
            </button>
            <button type="button" onclick="window.__fgCloseModals()" class="py-2 rounded-xl gold-gradient text-[#240406] font-black text-xs shadow">
              Confirm
            </button>
          </div>
        </div>
      </div>

      <div id="fg-bet-modal" class="hidden absolute inset-0 z-30 bg-black/80 backdrop-blur-[2px] flex items-end justify-center p-2.5">
        <div class="w-full rounded-2xl bg-[#260902] border-2 border-amber-400 p-3 space-y-2.5 shadow-2xl">
          <div class="flex items-center justify-between">
            <span class="text-xs font-black text-amber-300 uppercase">Select Bet Amount</span>
            <button type="button" onclick="window.__fgCloseModals()" class="text-amber-200 text-xl leading-none">&times;</button>
          </div>
          <div class="grid grid-cols-3 gap-1.5 max-h-48 overflow-y-auto">
            ${BET_OPTIONS.map(amt => `
              <button type="button" onclick="window.__fgPickBet(${amt})" class="py-2 rounded-xl font-black text-xs border transition ${fgBet === amt ? "gold-gradient text-[#240406] border-white" : "bg-black/50 text-amber-200 border-amber-500/30 hover:border-amber-400"}">
                ₹${amt.toLocaleString("en-IN")}
              </button>
            `).join("")}
          </div>
        </div>
      </div>

    </div>
  `;

  function renderGridAndReel(highlightWin = false) {
    const gridEl = document.getElementById("fg-main-grid");
    const multEl = document.getElementById("fg-mult-col");
    if (!gridEl || !multEl) return;

    let cellsHtml = "";
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const sym = grid[r][c];
        const winRow = highlightWin && r === 1;
        cellsHtml += `
          <div class="h-14 rounded-xl bg-gradient-to-b ${sym.gemBg} border ${winRow ? "border-amber-200 ring-2 ring-amber-300/80 scale-[1.02]" : ""} flex flex-col items-center justify-center shadow-inner transition-transform duration-150">
            <span class="text-2xl font-black ${sym.color} leading-none drop-shadow">${sym.glyph}</span>
            <span class="text-[8px] font-bold text-amber-100/75 mt-0.5">${sym.label}</span>
          </div>
        `;
      }
    }
    gridEl.innerHTML = cellsHtml;

    const shiftClass = nudgeOffset === -1 ? "-translate-y-1" : (nudgeOffset === 1 ? "translate-y-1" : "translate-y-0");
    multEl.innerHTML = reelMults.map((m, idx) => {
      const isActive = idx === 1;
      return `
        <div class="${shiftClass} rounded-lg py-1.5 px-1 text-center font-black transition-transform duration-200 ${isActive ? "bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 text-[#240406] text-xs shadow-md scale-105" : "bg-black/55 text-amber-300/85 border border-amber-500/30 text-[10px]"}">
          ${m}x
        </div>
      `;
    }).join("");

    const badge = document.getElementById("fg-nudge-badge");
    if (badge) {
      badge.innerText = nudgeOffset !== 0 ? `NUDGE ${nudgeOffset > 0 ? "▲" : "▼"}` : "NUDGE READY";
    }
  }

  function syncHud() {
    const eff = getEffectiveBet();
    const betVal = document.getElementById("fg-bet-val");
    const modalBase = document.getElementById("fg-modal-base-bet");
    const balVal = document.getElementById("fg-bal-val");
    const winVal = document.getElementById("fg-win-display");
    const pill = document.getElementById("fg-extrabet-pill");
    const txEl = document.getElementById("fg-tx-id");

    if (betVal) betVal.innerText = `₹${eff}`;
    if (modalBase) modalBase.innerText = `₹${fgBet}`;
    if (balVal) balVal.innerText = `₹${formatBal()}`;
    if (winVal) winVal.innerText = `₹${lastWinAmount.toFixed(2)}`;
    if (txEl) txEl.innerText = lastTxId;
    if (typeof window.currentBet === "number") window.currentBet = eff;

    if (pill) {
      pill.innerText = extraBetMode;
      pill.className = extraBetMode === "OFF"
        ? "text-[9px] font-black px-1.5 py-0.5 rounded-full bg-black/60 text-rose-300 border border-rose-400/40"
        : "text-[9px] font-black px-1.5 py-0.5 rounded-full bg-emerald-500 text-slate-950";
    }
  }

  window.__fgToggleDrawer = () => {
    drawerOpen = !drawerOpen;
    const menu = document.getElementById("fg-drawer-menu");
    if (menu) menu.classList.toggle("hidden", !drawerOpen);
    fgSound(540, 0.05, "sine", 0.15);
  };

  window.__fgDrawerNotice = (msg) => {
    const b = document.getElementById("fg-banner-msg");
    if (b) b.innerText = msg;
    fgSound(620, 0.06, "triangle", 0.16);
  };

  window.__fgOpenExtraBet = () => {
    if (spinning) return;
    document.getElementById("fg-extrabet-modal")?.classList.remove("hidden");
  };

  window.__fgOpenBetSheet = () => {
    if (spinning) return;
    document.getElementById("fg-bet-modal")?.classList.remove("hidden");
  };

  window.__fgCloseModals = () => {
    document.getElementById("fg-extrabet-modal")?.classList.add("hidden");
    document.getElementById("fg-bet-modal")?.classList.add("hidden");
    syncHud();
  };

  window.__fgStepBaseBet = (delta) => {
    const idx = BET_OPTIONS.indexOf(fgBet);
    const nextIdx = Math.max(0, Math.min(BET_OPTIONS.length - 1, (idx === -1 ? 2 : idx) + delta));
    fgBet = BET_OPTIONS[nextIdx];
    syncHud();
    fgSound(580, 0.04, "sine", 0.14);
  };

  window.__fgPickBet = (amt) => {
    fgBet = amt;
    window.__fgCloseModals();
    fgSound(640, 0.05, "triangle", 0.16);
  };

  window.__fgSelectExtraMode = (mode) => {
    extraBetMode = mode;
    const m15 = document.getElementById("fg-mode-15x");
    const m8 = document.getElementById("fg-mode-8x");
    if (m15) m15.className = mode === "1.5X" ? "rounded-xl p-2 border text-left transition bg-amber-500/30 border-amber-300" : "rounded-xl p-2 border text-left transition bg-black/45 border-amber-500/30";
    if (m8) m8.className = mode === "8X" ? "rounded-xl p-2 border text-left transition bg-amber-500/30 border-amber-300" : "rounded-xl p-2 border text-left transition bg-black/45 border-amber-500/30";
    syncHud();
    fgSound(680, 0.06, "triangle", 0.18);
  };

  window.__fgToggleTurbo = () => {
    turboSpin = !turboSpin;
    const tBtn = document.getElementById("fg-turbo-btn");
    const hint = document.getElementById("fg-turbo-hint");
    if (tBtn) {
      tBtn.className = turboSpin
        ? "w-9 h-9 rounded-full bg-amber-400 text-[#240406] border-amber-100 border flex items-center justify-center text-sm font-black active:scale-95"
        : "w-9 h-9 rounded-full bg-black/50 text-amber-300 border-amber-400/40 border flex items-center justify-center text-sm font-black active:scale-95";
    }
    if (hint) hint.innerText = turboSpin ? "Turbo ON" : "Press turbo spin";
    fgSound(turboSpin ? 760 : 420, 0.05, "sine", 0.15);
  };

  window.__fgToggleAuto = () => {
    autoSpinActive = !autoSpinActive;
    const aBtn = document.getElementById("fg-auto-btn");
    const banner = document.getElementById("fg-banner-msg");
    if (aBtn) aBtn.innerText = autoSpinActive ? "■" : "▶";
    if (banner) banner.innerText = autoSpinActive ? "Auto Spin Active (Tap ■ to stop)" : "Auto Spin Stopped";
    if (autoSpinActive && !spinning) {
      window.__fgSpinOnce();
    }
  };

  window.__fgSpinOnce = () => {
    if (spinning) return;
    const stake = getEffectiveBet();

    if (window.RoyalEngine && typeof RoyalEngine.placeBet === "function") {
      if (!RoyalEngine.placeBet(stake)) {
        autoSpinActive = false;
        const aBtn = document.getElementById("fg-auto-btn");
        if (aBtn) aBtn.innerText = "▶";
        return;
      }
    }

    spinning = true;
    lastWinAmount = 0;
    lastTxId = `${Math.floor(10000 + Math.random() * 89999)}-${Math.floor(1000000 + Math.random() * 8999999)}-${Math.floor(10000000 + Math.random() * 89999999)}`;
    syncHud();
    fgSound(460, 0.07, "triangle", 0.2);

    const banner = document.getElementById("fg-banner-msg");
    if (banner) banner.innerText = "Reels & EX Nudge spinning...";

    const outcome = (window.RoyalEngine && typeof RoyalEngine.decideOutcome === "function")
      ? RoyalEngine.decideOutcome(stake, { minMult: extraBetMode === "8X" ? 2.0 : 1.35, maxMult: extraBetMode === "8X" ? 12.0 : 5.0 })
      : { isWin: Math.random() < 0.35, multiplier: 1.8, winAmount: +(stake * 1.8).toFixed(2) };

    const ticks = turboSpin ? 3 : 7;
    const intervalMs = turboSpin ? 45 : 75;
    let step = 0;

    const spinLoop = fgTimer(setInterval(() => {
      step++;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          grid[r][c] = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
        }
      }
      nudgeOffset = (step % 3) - 1;
      reelMults = [
        NUDGE_MULTS[Math.floor(Math.random() * NUDGE_MULTS.length)],
        NUDGE_MULTS[Math.floor(Math.random() * NUDGE_MULTS.length)],
        NUDGE_MULTS[Math.floor(Math.random() * NUDGE_MULTS.length)]
      ];
      renderGridAndReel(false);

      if (step >= ticks) {
        clearInterval(spinLoop);
        nudgeOffset = 0;

        if (outcome.isWin) {
          const winSym = extraBetMode === "8X" ? SYMBOLS[0] : (Math.random() < 0.5 ? SYMBOLS[0] : SYMBOLS[1]);
          grid[1] = [winSym, winSym, winSym];
          const hitMult = Math.max(1, +(outcome.multiplier || 1.5).toFixed(2));
          const midReelMult = extraBetMode === "8X" ? Math.max(10, Math.round(hitMult)) : Math.max(2, Math.round(hitMult));
          reelMults = [1, midReelMult, 5];

          const payout = +(outcome.winAmount || stake * hitMult).toFixed(2);
          lastWinAmount = payout;

          if (window.RoyalEngine && typeof RoyalEngine.creditWin === "function") {
            RoyalEngine.creditWin(payout, "Fortune Gems 500", payout >= stake * 3);
          }
          fgBursts(18);
          renderGridAndReel(true);
          syncHud();
          if (banner) banner.innerText = `💎 FORTUNE HIT! +₹${payout.toFixed(2)} (${midReelMult}x)`;
        } else {
          if (grid[1][0].id === grid[1][1].id && grid[1][1].id === grid[1][2].id) {
            grid[1][2] = SYMBOLS[6];
          }
          reelMults = [1, 1, 2];
          lastWinAmount = 0;
          fgSound(150, 0.2, "sawtooth", 0.22);
          renderGridAndReel(false);
          syncHud();
          if (banner) banner.innerText = "No payline match — Spin again!";
        }

        spinning = false;
        if (autoSpinActive) {
          fgTimer(setTimeout(() => {
            if (autoSpinActive && !spinning) window.__fgSpinOnce();
          }, turboSpin ? 220 : 520));
        }
      }
    }, intervalMs));
  };

  renderGridAndReel(false);
  syncHud();
}

// ==================== 2. MONEY COMING ====================
function renderMoneyComing(el) {
  const WHEEL_WEDGES = ["₹50", "2X", "₹200", "5X", "₹500", "10X", "₹1000", "BONUS"];
  let wheelAngle = 0;
  let wheelVel = 0.015;
  let spinning = false;
  let spinEndTime = 0;
  let digits = ["0", "5", "0", "2X"];
  let targetDigits = ["0", "5", "0", "2X"];

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#7a1218] to-[#260406] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <canvas id="mc-canvas" width="360" height="235" class="w-full h-56 rounded-xl bg-[#1a0305] border border-amber-500/40 block"></canvas>

        <div class="bg-black/50 border border-amber-500/25 rounded-xl py-1.5 px-3 flex justify-between items-center text-xs">
          <span id="mc-status" class="font-extrabold text-amber-300">Numbers form direct cash win!</span>
          <span id="mc-win-lbl" class="font-black text-emerald-400">WIN: ₹0.00</span>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="triggerMCSpin()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow-lg active:scale-95">SPIN</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("mc-canvas");
  const ctx = canvas.getContext("2d");

  function drawMCFrame(now) {
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const wx = W / 2;
    const wy = 72;
    const wr = 58;
    wheelAngle += wheelVel;
    if (wheelVel > 0.015) wheelVel *= 0.985;

    ctx.save();
    ctx.translate(wx, wy);
    ctx.rotate(wheelAngle);
    for (let i = 0; i < 8; i++) {
      const a1 = (i * Math.PI) / 4;
      const a2 = ((i + 1) * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, wr, a1, a2);
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? "#047857" : "#b45309";
      ctx.fill();
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.save();
      ctx.rotate(a1 + Math.PI / 8);
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 10px sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(WHEEL_WEDGES[i], wr - 7, 3);
      ctx.restore();
    }
    ctx.restore();

    ctx.beginPath();
    ctx.arc(wx, wy, 14, 0, Math.PI * 2);
    ctx.fillStyle = "#facc15";
    ctx.fill();
    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.moveTo(wx - 7, wy - wr - 6);
    ctx.lineTo(wx + 7, wy - wr - 6);
    ctx.lineTo(wx, wy - wr + 6);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#facc15";
    drawCoreRoundRect(ctx, 24, 134, W - 48, 22, 6);
    ctx.fill();
    ctx.fillStyle = "#240406";
    ctx.font = "900 12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("★ MONEY COMING ★", W / 2, 149);

    const drumW = 68;
    const drumH = 62;
    const drumY = 162;

    for (let i = 0; i < 4; i++) {
      const dx = 22 + i * (drumW + 12);
      const isRolling = spinning && now < spinEndTime - (3 - i) * 140;

      ctx.fillStyle = i === 3 ? "#f59e0b" : "#ffffff";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.5;
      drawCoreRoundRect(ctx, dx, drumY, drumW, drumH, 10);
      ctx.fill();
      ctx.stroke();

      const val = isRolling
        ? (i === 3 ? ["2X", "5X", "10X", "WHEEL"][Math.floor(now / 50) % 4] : String(Math.floor(now / 45 + i) % 10))
        : digits[i];

      ctx.fillStyle = "#240406";
      ctx.font = i === 3 ? "900 18px sans-serif" : "900 30px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(val, dx + drumW / 2, drumY + drumH / 2);
    }

    if (spinning && now >= spinEndTime) {
      spinning = false;
      digits = [...targetDigits];
    }

    activeRafId = requestAnimationFrame(drawMCFrame);
  }
  activeRafId = requestAnimationFrame(drawMCFrame);

  window.triggerMCSpin = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;

    spinning = true;
    spinEndTime = performance.now() + 950;
    wheelVel = 0.25;
    document.getElementById("mc-status").innerText = "Rolling cylinders...";

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 4.5 });
    if (outcome.isWin) {
      const s = Math.min(999, Math.max(1, Math.round(outcome.winAmount))).toString().padStart(3, "0");
      targetDigits = [s[0], s[1], s[2], `${outcome.multiplier}X`];
    } else {
      targetDigits = ["0", "0", "0", "--"];
    }

    registerTimer(setTimeout(() => {
      if (outcome.isWin) {
        RoyalEngine.creditWin(outcome.winAmount, "Money Coming", outcome.multiplier >= 2.2);
        spawnCoinBurst(16);
        document.getElementById("mc-status").innerText = `CASH COLLECTED +₹${outcome.winAmount}!`;
        document.getElementById("mc-win-lbl").innerText = `WIN: +₹${outcome.winAmount}`;
      } else {
        document.getElementById("mc-status").innerText = "Try again for Wheel Bonus!";
        document.getElementById("mc-win-lbl").innerText = "WIN: ₹0.00";
      }
    }, 960));
  };
}

// ==================== 3. SUPER ACE DELUXE ====================
function renderSuperAce(el) {
  const CARD_FACES = [
    { label: "A", suit: "♠", color: "#0f172a", gold: true },
    { label: "K", suit: "♥", color: "#dc2626", gold: true },
    { label: "Q", suit: "♦", color: "#dc2626", gold: false },
    { label: "J", suit: "♣", color: "#0f172a", gold: false },
    { label: "10", suit: "♠", color: "#0f172a", gold: false },
    { label: "A", suit: "♦", color: "#dc2626", gold: true }
  ];

  let comboIdx = 0;
  let dropOffset = 0;
  let dealing = false;
  let cardsGrid = Array(20).fill(0).map((_, i) => ({ ...CARD_FACES[i % CARD_FACES.length], joker: false }));

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#1e3a8a] to-[#0f172a] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <canvas id="sa-canvas" width="360" height="235" class="w-full h-56 rounded-xl bg-[#0c142c] border border-amber-400/40 block"></canvas>

        <div class="bg-black/50 border border-amber-500/25 rounded-xl py-1.5 px-3 flex justify-between items-center text-xs">
          <span id="sa-status" class="font-extrabold text-amber-300">Golden Cards flip into Wild Jokers!</span>
          <span id="sa-win-lbl" class="font-black text-emerald-400">WIN: ₹0.00</span>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="triggerSADeal()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow-lg active:scale-95">DEAL</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("sa-canvas");
  const ctx = canvas.getContext("2d");

  function drawSAFrame() {
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    if (dropOffset > 0) dropOffset = Math.max(0, dropOffset - 6);

    const multLabels = ["x1", "x2", "x3", "x5", "x10"];
    multLabels.forEach((lbl, idx) => {
      const bx = 14 + idx * 67;
      ctx.fillStyle = idx === comboIdx ? "#facc15" : "rgba(255,255,255,0.08)";
      drawCoreRoundRect(ctx, bx, 8, 62, 22, 6);
      ctx.fill();

      ctx.fillStyle = idx === comboIdx ? "#240406" : "#fde68a";
      ctx.font = "900 12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(lbl, bx + 31, 23);
    });

    const cw = 62;
    const ch = 44;
    for (let i = 0; i < 20; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const x = 14 + col * 67;
      const y = 38 + row * 48 - dropOffset;
      const card = cardsGrid[i];

      ctx.fillStyle = card.joker ? "#f59e0b" : (card.gold ? "#fef08a" : "#ffffff");
      ctx.strokeStyle = card.gold || card.joker ? "#facc15" : "#94a3b8";
      ctx.lineWidth = card.gold ? 2 : 1;
      drawCoreRoundRect(ctx, x, y, cw, ch, 6);
      ctx.fill();
      ctx.stroke();

      if (card.joker) {
        ctx.font = "22px Arial";
        ctx.textAlign = "center";
        ctx.fillText("🃏", x + cw / 2, y + 29);
      } else {
        ctx.fillStyle = card.color;
        ctx.font = "900 14px sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(card.label, x + 6, y + 16);
        ctx.font = "18px Arial";
        ctx.textAlign = "right";
        ctx.fillText(card.suit, x + cw - 6, y + 34);
      }
    }

    activeRafId = requestAnimationFrame(drawSAFrame);
  }
  activeRafId = requestAnimationFrame(drawSAFrame);

  window.triggerSADeal = () => {
    if (dealing) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    dealing = true;
    dropOffset = 48;
    playTone(520, 0.06, "triangle");

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 5.0 });
    cardsGrid = Array(20).fill(0).map(() => ({
      ...CARD_FACES[Math.floor(Math.random() * CARD_FACES.length)],
      joker: false
    }));

    if (outcome.isWin) {
      comboIdx = Math.min(4, comboIdx + 1);
      cardsGrid[5] = { label: "JOKER", suit: "🃏", color: "#000", gold: true, joker: true };
      cardsGrid[6] = { label: "A", suit: "♠", color: "#0f172a", gold: true, joker: false };
      cardsGrid[7] = { label: "A", suit: "♠", color: "#0f172a", gold: true, joker: false };
      cardsGrid[8] = { label: "JOKER", suit: "🃏", color: "#000", gold: true, joker: true };

      RoyalEngine.creditWin(outcome.winAmount, "Super Ace", comboIdx >= 2);
      spawnCoinBurst(16);
      document.getElementById("sa-status").innerText = `CASCADE COMBO +₹${outcome.winAmount}!`;
      document.getElementById("sa-win-lbl").innerText = `WIN: +₹${outcome.winAmount}`;
    } else {
      comboIdx = 0;
      document.getElementById("sa-status").innerText = "Deal again to climb x1 → x10!";
      document.getElementById("sa-win-lbl").innerText = "WIN: ₹0.00";
    }
    dealing = false;
  };
}

// ==================== 4. MONEY POT DELUXE ====================
function renderMoneyPot(el) {
  const POT_ITEMS = ["🪙", "🧧", "💰", "🏺", "❓"];
  let respinCount = 0;
  let spinning = false;
  let grandTicker = 15000.0;
  let potCells = Array(12).fill(0).map((_, i) => ({ icon: POT_ITEMS[i % POT_ITEMS.length], locked: false }));

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#7f1d1d] to-[#260406] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <canvas id="mp-canvas" width="360" height="235" class="w-full h-56 rounded-xl bg-[#1a0305] border border-amber-500/40 block"></canvas>

        <div class="bg-black/50 border border-amber-500/25 rounded-xl py-1.5 px-3 flex justify-between items-center text-xs">
          <span id="mp-status" class="font-extrabold text-amber-300">Lock 3 Pots for Free Respins!</span>
          <span id="mp-win-lbl" class="font-black text-emerald-400">WIN: ₹0.00</span>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button id="mp-spin-btn" onclick="triggerMPSpin()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow-lg active:scale-95">SPIN</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("mp-canvas");
  const ctx = canvas.getContext("2d");

  function drawMPFrame() {
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    grandTicker += 0.03;

    const jackpots = [
      { name: "GRAND", val: `₹${grandTicker.toFixed(0)}`, bg: "#581c87" },
      { name: "MAJOR", val: "₹300", bg: "#881337" },
      { name: "MINOR", val: "₹75", bg: "#1e3a8a" },
      { name: "MINI", val: "₹45", bg: "#065f46" }
    ];
    jackpots.forEach((j, i) => {
      const jx = 10 + i * 86;
      ctx.fillStyle = j.bg;
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 1.5;
      drawCoreRoundRect(ctx, jx, 8, 82, 34, 7);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#fde68a";
      ctx.font = "bold 9px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(j.name, jx + 41, 20);
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 12px sans-serif";
      ctx.fillText(j.val, jx + 41, 35);
    });

    ctx.font = "28px Arial";
    ctx.textAlign = "center";
    ctx.fillText("🤑", 42, 72);
    ctx.fillStyle = respinCount > 0 ? "#10b981" : "#facc15";
    ctx.font = "900 12px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(respinCount > 0 ? `🔥 FREE RESPINS LEFT: ${respinCount}` : "★ GOLDEN LOCK & RESPIN ★", W - 16, 68);

    const cw = 78;
    const ch = 46;
    for (let i = 0; i < 12; i++) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const x = 14 + col * 84;
      const y = 82 + row * 50;
      const cell = potCells[i];

      ctx.fillStyle = cell.locked ? "rgba(250, 204, 21, 0.32)" : "#3b090d";
      ctx.strokeStyle = cell.locked ? "#fef08a" : "rgba(250, 204, 21, 0.35)";
      ctx.lineWidth = cell.locked ? 2.5 : 1.2;
      drawCoreRoundRect(ctx, x, y, cw, ch, 8);
      ctx.fill();
      ctx.stroke();

      ctx.font = "24px Arial";
      ctx.textAlign = "center";
      ctx.fillText(cell.icon, x + cw / 2, y + 31);
    }

    activeRafId = requestAnimationFrame(drawMPFrame);
  }
  activeRafId = requestAnimationFrame(drawMPFrame);

  window.triggerMPSpin = () => {
    if (spinning) return;
    const isFree = respinCount > 0;
    if (!isFree) {
      if (!RoyalEngine.placeBet(currentBet)) return;
    } else {
      respinCount -= 1;
    }

    spinning = true;
    playTone(500, 0.06, "triangle");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 4.5 });

    potCells = potCells.map(cell =>
      cell.locked && isFree
        ? cell
        : { icon: POT_ITEMS[Math.floor(Math.random() * POT_ITEMS.length)], locked: false }
    );

    if (outcome.isWin) {
      potCells[4] = { icon: "🏺", locked: true };
      potCells[5] = { icon: "🏺", locked: true };
      potCells[6] = { icon: "🏺", locked: true };
      if (!isFree && Math.random() < 0.45) respinCount = 2;

      RoyalEngine.creditWin(outcome.winAmount, "Money Pot", outcome.multiplier >= 2.2);
      spawnCoinBurst(16);
      document.getElementById("mp-status").innerText = `POT JACKPOT +₹${outcome.winAmount}!`;
      document.getElementById("mp-win-lbl").innerText = `WIN: +₹${outcome.winAmount}`;
    } else {
      if (respinCount === 0) potCells.forEach(c => (c.locked = false));
      document.getElementById("mp-status").innerText = isFree ? "Free Respin complete!" : "Spin to lock Golden Pots!";
      document.getElementById("mp-win-lbl").innerText = "WIN: ₹0.00";
    }

    document.getElementById("mp-spin-btn").innerText = respinCount > 0 ? `FREE (${respinCount})` : "SPIN";
    spinning = false;
  };
}

// ==================== 5. REAL AVIATOR ====================
function renderAviator(el) {
  let phase = "COUNTDOWN";
  let countdown = 3.5;
  let mult = 1.00;
  let crashPoint = 1.85;
  let sunAngle = 0;
  let propAngle = 0;
  let livePopups = [];

  const history = [
    { val: "1.84x", cls: "bg-sky-950/90 text-sky-300 border-sky-500/40" },
    { val: "4.62x", cls: "bg-purple-950/90 text-purple-300 border-purple-500/40" },
    { val: "1.12x", cls: "bg-sky-950/90 text-sky-300 border-sky-500/40" },
    { val: "14.20x", cls: "bg-pink-950/90 text-pink-300 border-pink-500/50" },
    { val: "2.35x", cls: "bg-purple-950/90 text-purple-300 border-purple-500/40" }
  ];

  const slots = [
    { id: 1, bet: 5, state: "IDLE", auto: 0 },
    { id: 2, bet: 10, state: "IDLE", auto: 2.0 }
  ];

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div id="av-history" class="flex items-center gap-1.5 overflow-x-auto pb-0.5">
        ${history.map(h => `<span class="${h.cls} border text-[10px] font-black px-2 py-0.5 rounded-full shrink-0">${h.val}</span>`).join("")}
      </div>

      <div class="h-48 rounded-2xl bg-[#0b0d14] border-2 border-rose-500/60 relative overflow-hidden shadow-2xl">
        <canvas id="aviator-canvas" width="380" height="192" class="w-full h-full block"></canvas>

        <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div id="av-flew-banner" class="hidden text-xs font-black tracking-widest text-rose-400 uppercase mb-0.5">FLEW AWAY!</div>
          <div id="av-mult" class="text-4xl font-black text-white drop-shadow-[0_2px_10px_rgba(244,63,94,0.8)]">1.00x</div>

          <div id="av-wait-box" class="mt-2 w-44 text-center space-y-1">
            <p class="text-[10px] font-extrabold text-amber-300 uppercase tracking-wider">WAITING FOR NEXT ROUND</p>
            <div class="w-full h-1.5 bg-white/15 rounded-full overflow-hidden">
              <div id="av-wait-bar" class="h-full bg-rose-500 transition-all duration-100" style="width: 100%"></div>
            </div>
          </div>
        </div>

        <div class="absolute top-2 left-2 bg-black/60 border border-white/10 rounded-full px-2 py-0.5 flex items-center gap-1 text-[9px] text-emerald-400 font-bold">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span id="av-players-count">418 Live</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-2">
        ${slots.map(s => `
          <div class="bg-[#181b26] border border-white/10 rounded-2xl p-2 space-y-1.5">
            <div class="flex items-center gap-1 overflow-x-auto bet-chips-scroll">
              ${BET_STEPS.map(v => `
                <button onclick="setAvSlotBet(${s.id}, ${v})" id="av-chip-${s.id}-${v}" class="shrink-0 px-2 py-0.5 rounded text-[10px] ${v === s.bet ? 'bg-amber-400 text-black font-black' : 'bg-black/50 text-slate-300 font-bold'}">
                  ₹${v}
                </button>
              `).join("")}
            </div>

            <div class="flex items-center justify-between gap-2">
              <div class="space-y-1">
                <div class="flex items-center gap-1.5 bg-black/60 px-2 py-1 rounded-lg border border-white/10">
                  <button onclick="stepAvSlotBet(${s.id}, -1)" class="w-5 h-5 rounded bg-white/10 font-black text-xs text-white">-</button>
                  <span class="text-xs font-black text-white min-w-[34px] text-center">₹<span id="av-bet-lbl-${s.id}">${s.bet}</span></span>
                  <button onclick="stepAvSlotBet(${s.id}, 1)" class="w-5 h-5 rounded bg-white/10 font-black text-xs text-white">+</button>
                </div>
                <div class="flex items-center gap-1 text-[9px] font-bold text-slate-300">
                  <span>Auto:</span>
                  <button onclick="cycleAvAuto(${s.id})" id="av-auto-lbl-${s.id}" class="px-1.5 py-0.5 rounded bg-black/60 border border-amber-400/40 text-amber-300">
                    ${s.auto > 0 ? s.auto.toFixed(1) + 'x' : 'OFF'}
                  </button>
                </div>
              </div>

              <button id="av-btn-${s.id}" onclick="toggleAvSlot(${s.id})" class="flex-1 h-12 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg flex flex-col items-center justify-center leading-tight active:scale-95 transition">
                <span>BET</span>
                <span class="text-xs">₹${s.bet}.00</span>
              </button>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="bg-black/40 border border-white/10 rounded-xl px-2.5 py-1.5 flex items-center justify-between text-[10px]">
        <span class="text-slate-400">Live Cashout:</span>
        <span id="av-feed-text" class="text-emerald-400 font-bold">Player82*** won ₹245.00 @ 2.45x</span>
      </div>
    </div>
  `;

  const canvas = document.getElementById("aviator-canvas");
  const ctx = canvas.getContext("2d");

  function drawRedPropPlane(x, y, pitchRad) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(pitchRad);

    ctx.beginPath();
    ctx.moveTo(-26, 2);
    ctx.lineTo(-44 - Math.random() * 12, 0);
    ctx.lineTo(-26, -3);
    ctx.fillStyle = "rgba(251, 191, 36, 0.9)";
    ctx.fill();

    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.moveTo(24, 0);
    ctx.quadraticCurveTo(10, -9, -22, -5);
    ctx.lineTo(-26, -13);
    ctx.lineTo(-18, -3);
    ctx.lineTo(-24, 5);
    ctx.quadraticCurveTo(6, 7, 24, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-10, -2, 22, 2);
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.ellipse(6, -4, 6, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#b91c1c";
    ctx.beginPath();
    ctx.moveTo(4, 1);
    ctx.lineTo(-8, 12);
    ctx.lineTo(-14, 10);
    ctx.lineTo(-4, 1);
    ctx.closePath();
    ctx.fill();

    propAngle += 0.85;
    const propH = Math.sin(propAngle) * 11;
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(25, -propH);
    ctx.lineTo(25, propH);
    ctx.stroke();

    ctx.restore();
  }

  function renderAviatorCanvas() {
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const ox = 24, oy = H - 20;
    sunAngle += 0.004;
    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(sunAngle);
    for (let i = 0; i < 18; i++) {
      ctx.rotate((Math.PI * 2) / 18);
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.025)" : "rgba(244,63,94,0.02)";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(500, -24);
      ctx.lineTo(500, 24);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ox, 10);
    ctx.lineTo(ox, oy);
    ctx.lineTo(W - 10, oy);
    ctx.stroke();

    if (phase === "FLYING") {
      const progress = Math.min(1, (mult - 1) / 3.2);
      const bobY = mult > 2.2 ? Math.sin(mult * 6) * 6 : 0;
      const endX = ox + 24 + progress * (W - 95);
      const endY = oy - 16 - Math.pow(progress, 0.82) * (H - 65) + bobY;

      const grad = ctx.createLinearGradient(0, endY, 0, oy);
      grad.addColorStop(0, "rgba(244, 63, 94, 0.48)");
      grad.addColorStop(1, "rgba(244, 63, 94, 0.0)");

      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.quadraticCurveTo(ox + (endX - ox) * 0.55, oy, endX, endY);
      ctx.lineTo(endX, oy);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.quadraticCurveTo(ox + (endX - ox) * 0.55, oy, endX, endY);
      ctx.strokeStyle = "#ff1e42";
      ctx.lineWidth = 4;
      ctx.shadowColor = "#ff1e42";
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.shadowBlur = 0;

      drawRedPropPlane(endX, endY, -0.28);
    } else if (phase === "CRASHED") {
      ctx.fillStyle = "rgba(244, 63, 94, 0.25)";
      ctx.beginPath();
      ctx.arc(W * 0.65, H * 0.35, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "32px Arial";
      ctx.fillText("💥", W * 0.65 - 16, H * 0.35 + 12);
    }

    livePopups = livePopups.filter(p => {
      p.y -= 0.6;
      p.alpha -= 0.015;
      ctx.fillStyle = `rgba(16, 185, 129, ${Math.max(0, p.alpha)})`;
      ctx.font = "bold 10px sans-serif";
      ctx.fillText(p.text, W - 135, p.y);
      return p.alpha > 0;
    });
  }

  function updateSlotButtonsUI() {
    slots.forEach(s => {
      const btn = document.getElementById(`av-btn-${s.id}`);
      if (!btn) return;
      if (s.state === "IDLE") {
        btn.className = "flex-1 h-12 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg flex flex-col items-center justify-center leading-tight active:scale-95 transition";
        btn.innerHTML = `<span>BET</span><span class="text-xs">₹${s.bet}.00</span>`;
      } else if (s.state === "QUEUED") {
        btn.className = "flex-1 h-12 rounded-xl bg-rose-600 text-white font-black text-sm shadow-lg flex flex-col items-center justify-center leading-tight active:scale-95 transition";
        btn.innerHTML = `<span>CANCEL</span><span class="text-[10px]">Waiting...</span>`;
      } else if (s.state === "FLYING") {
        const payout = (s.bet * mult).toFixed(2);
        btn.className = "flex-1 h-12 rounded-xl gold-gradient text-[#240406] font-black text-sm shadow-lg flex flex-col items-center justify-center leading-tight active:scale-95 transition";
        btn.innerHTML = `<span>CASH OUT</span><span class="text-xs">₹${payout}</span>`;
      }
    });
  }

  window.setAvSlotBet = (slotId, val) => {
    const s = slots.find(x => x.id === slotId);
    if (!s || s.state !== "IDLE") return;
    s.bet = val;
    document.getElementById(`av-bet-lbl-${slotId}`).innerText = val;
    BET_STEPS.forEach(v => {
      const chip = document.getElementById(`av-chip-${slotId}-${v}`);
      if (chip) {
        chip.className = v === val ? "shrink-0 px-2 py-0.5 rounded text-[10px] bg-amber-400 text-black font-black" : "shrink-0 px-2 py-0.5 rounded text-[10px] bg-black/50 text-slate-300 font-bold";
      }
    });
    updateSlotButtonsUI();
    playTone(600, 0.04, "sine");
  };

  window.stepAvSlotBet = (slotId, dir) => {
    const s = slots.find(x => x.id === slotId);
    if (!s || s.state !== "IDLE") return;
    let idx = BET_STEPS.indexOf(s.bet);
    if (idx === -1) idx = 3;
    idx = Math.max(0, Math.min(BET_STEPS.length - 1, idx + dir));
    setAvSlotBet(slotId, BET_STEPS[idx]);
  };

  window.cycleAvAuto = (slotId) => {
    const s = slots.find(x => x.id === slotId);
    const presets = [0, 1.5, 2.0, 3.0, 5.0];
    const nextIdx = (presets.indexOf(s.auto) + 1) % presets.length;
    s.auto = presets[nextIdx];
    document.getElementById(`av-auto-lbl-${slotId}`).innerText = s.auto > 0 ? `${s.auto.toFixed(1)}x` : "OFF";
  };

  window.toggleAvSlot = (slotId) => {
    const s = slots.find(x => x.id === slotId);
    if (!s) return;

    if (s.state === "IDLE") {
      s.state = "QUEUED";
      playTone(500, 0.06, "sine");
      updateSlotButtonsUI();
    } else if (s.state === "QUEUED") {
      s.state = "IDLE";
      updateSlotButtonsUI();
    } else if (s.state === "FLYING" && phase === "FLYING") {
      s.state = "IDLE";
      const win = +(s.bet * mult).toFixed(2);
      RoyalEngine.creditWin(win, "Aviator", mult >= 2.2);
      spawnCoinBurst(14);
      livePopups.push({ text: `You +₹${win} @ ${mult.toFixed(2)}x`, y: 150, alpha: 1 });
      updateSlotButtonsUI();
    }
  };

  function startFlightRound() {
    phase = "FLYING";
    mult = 1.00;
    document.getElementById("av-wait-box").classList.add("hidden");
    document.getElementById("av-flew-banner").classList.add("hidden");
    const multEl = document.getElementById("av-mult");
    multEl.className = "text-4xl font-black text-white drop-shadow-[0_2px_10px_rgba(244,63,94,0.8)]";

    let totalStake = 0;
    slots.forEach(s => {
      if (s.state === "QUEUED") {
        if (RoyalEngine.placeBet(s.bet)) {
          s.state = "FLYING";
          totalStake += s.bet;
        } else {
          s.state = "IDLE";
        }
      }
    });

    if (totalStake > 0) {
      const outcome = RoyalEngine.decideOutcome(totalStake, { minMult: 1.45, maxMult: 5.0 });
      crashPoint = outcome.isWin ? Math.max(1.6, outcome.multiplier + 0.35) : +(1.01 + Math.random() * 0.22).toFixed(2);
    } else {
      crashPoint = +(1.35 + Math.random() * 6.5).toFixed(2);
    }
    updateSlotButtonsUI();
  }

  function triggerCrashRound() {
    phase = "CRASHED";
    playTone(130, 0.3, "sawtooth");
    document.getElementById("av-flew-banner").classList.remove("hidden");
    const multEl = document.getElementById("av-mult");
    multEl.innerText = `${crashPoint.toFixed(2)}x`;
    multEl.className = "text-4xl font-black text-rose-500 drop-shadow";

    slots.forEach(s => {
      if (s.state === "FLYING") s.state = "IDLE";
    });
    updateSlotButtonsUI();

    const badgeCls = crashPoint >= 10
      ? "bg-pink-950/90 text-pink-300 border-pink-500/50"
      : (crashPoint >= 2 ? "bg-purple-950/90 text-purple-300 border-purple-500/40" : "bg-sky-950/90 text-sky-300 border-sky-500/40");
    history.unshift({ val: `${crashPoint.toFixed(2)}x`, cls: badgeCls });
    document.getElementById("av-history").innerHTML = history.slice(0, 7).map(h => `<span class="${h.cls} border text-[10px] font-black px-2 py-0.5 rounded-full shrink-0">${h.val}</span>`).join("");

    registerTimer(setTimeout(() => {
      phase = "COUNTDOWN";
      countdown = 3.5;
      mult = 1.00;
      document.getElementById("av-flew-banner").classList.add("hidden");
      document.getElementById("av-wait-box").classList.remove("hidden");
      multEl.innerText = "1.00x";
      multEl.className = "text-4xl font-black text-white";
      document.getElementById("av-players-count").innerText = `${380 + Math.floor(Math.random() * 90)} Live`;
    }, 2200));
  }

  registerTimer(setInterval(() => {
    renderAviatorCanvas();

    if (phase === "COUNTDOWN") {
      countdown = +(countdown - 0.04).toFixed(2);
      const pct = Math.max(0, (countdown / 3.5) * 100);
      const bar = document.getElementById("av-wait-bar");
      if (bar) bar.style.width = `${pct}%`;
      if (countdown <= 0) startFlightRound();
    } else if (phase === "FLYING") {
      const speed = mult < 2 ? 0.014 : (mult < 5 ? 0.028 : 0.055);
      mult = +(mult + speed).toFixed(2);
      document.getElementById("av-mult").innerText = `${mult.toFixed(2)}x`;
      updateSlotButtonsUI();

      if (Math.random() < 0.06) {
        const fakeId = Math.floor(10 + Math.random() * 89);
        const fakeAmt = (Math.floor(Math.random() * 40 + 10) * mult).toFixed(0);
        livePopups.push({ text: `Player${fakeId}*** +₹${fakeAmt}`, y: 170, alpha: 1 });
        const feedEl = document.getElementById("av-feed-text");
        if (feedEl) feedEl.innerText = `Player${fakeId}*** won ₹${fakeAmt} @ ${mult.toFixed(2)}x`;
      }

      slots.forEach(s => {
        if (s.state === "FLYING" && s.auto > 0 && mult >= s.auto && mult < crashPoint) {
          toggleAvSlot(s.id);
        }
      });

      if (mult >= crashPoint) {
        triggerCrashRound();
      }
    }
  }, 40));
}

// ==================== 6. REAL CHICKEN ROAD ====================
function renderChickenRoad(el) {
  const RISK_MODES = {
    EASY: [1.15, 1.35, 1.65, 2.00, 2.60, 3.50, 5.20, 10.0],
    MEDIUM: [1.30, 1.75, 2.40, 3.50, 5.20, 8.50, 15.0, 30.0],
    HARD: [1.55, 2.40, 3.80, 6.20, 11.0, 22.0, 48.0, 100.0],
    HARDCORE: [2.00, 3.80, 7.50, 15.0, 32.0, 75.0, 200.0, 500.0]
  };

  let risk = "EASY";
  let runState = "IDLE";
  let currentLane = -1;
  let safeLanesLimit = 0;
  let chickenX = 28;
  let chickenY = 112;
  let jumpProgress = 0;
  let jumpStartX = 28;
  let jumpTargetX = 28;
  let cameraX = 0;
  let idleTick = 0;

  const cars = Array(8).fill(0).map((_, laneIdx) => ({
    lane: laneIdx,
    y: Math.random() * 200,
    speed: (laneIdx % 2 === 0 ? 1 : -1) * (1.8 + (laneIdx % 3) * 0.7),
    emoji: ["🚗", "🚕", "🚙", "🚚"][laneIdx % 4]
  }));

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="bg-[#2b0608] border border-amber-500/30 rounded-xl px-2.5 py-1.5 flex items-center justify-between">
        <span class="text-[11px] font-black text-amber-300">🐔 CHICKEN ROAD</span>
        <div class="flex gap-1 text-[9px] font-black">
          ${["EASY", "MEDIUM", "HARD", "HARDCORE"].map(r => `
            <button onclick="setCRMode('${r}')" id="cr-m-${r}" class="px-2 py-0.5 rounded ${r === risk ? 'gold-gradient text-[#240406]' : 'bg-black/50 text-amber-200'}">
              ${r === 'HARDCORE' ? 'HCORE' : r}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="h-56 rounded-2xl bg-[#1e222d] border-2 border-amber-400/70 relative overflow-hidden shadow-2xl">
        <canvas id="chicken-canvas" width="380" height="224" class="w-full h-full block"></canvas>

        <div class="absolute top-2 left-2 right-2 flex justify-between items-center pointer-events-none">
          <span id="cr-live-mult" class="bg-black/75 border border-amber-400 text-amber-300 text-xs font-black px-2.5 py-0.5 rounded-full">
            1.00x
          </span>
          <span id="cr-msg" class="bg-black/75 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
            Tap PLAY to cross highway!
          </span>
        </div>
      </div>

      ${renderBetBarHTML(
        `<div class="flex gap-1.5 flex-1">
          <button id="cr-go-btn" onclick="handleChickenGo()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow active:scale-95 transition">
            PLAY
          </button>
          <button id="cr-cash-btn" onclick="handleChickenCashOut()" class="hidden bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-3 py-2.5 rounded-xl text-xs shadow active:scale-95 transition">
            CASH ₹0
          </button>
        </div>`
      )}
    </div>
  `;

  const canvas = document.getElementById("chicken-canvas");
  const ctx = canvas.getContext("2d");
  const LANE_W = 68;
  const START_W = 58;

  window.setCRMode = (m) => {
    if (runState === "RUNNING") return;
    risk = m;
    ["EASY", "MEDIUM", "HARD", "HARDCORE"].forEach(r => {
      const b = document.getElementById(`cr-m-${r}`);
      if (b) b.className = r === risk ? "px-2 py-0.5 rounded gold-gradient text-[#240406]" : "px-2 py-0.5 rounded bg-black/50 text-amber-200";
    });
  };

  function resetChickenArena() {
    currentLane = -1;
    chickenX = 28;
    chickenY = 112;
    jumpProgress = 0;
    cameraX = 0;
    document.getElementById("cr-live-mult").innerText = "1.00x";
    document.getElementById("cr-cash-btn").classList.add("hidden");
  }

  window.handleChickenGo = () => {
    const mults = RISK_MODES[risk];

    if (runState !== "RUNNING") {
      if (!RoyalEngine.placeBet(currentBet)) return;
      resetChickenArena();
      runState = "RUNNING";
      const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.4, maxMult: 6.0 });
      safeLanesLimit = outcome.isWin ? Math.min(7, Math.floor(Math.random() * 3) + 2) : 0;
      document.getElementById("cr-go-btn").innerText = "JUMP NEXT →";
      document.getElementById("cr-msg").innerText = "Jump to 1st manhole!";
      return;
    }

    if (jumpProgress > 0 && jumpProgress < 1) return;

    const nextLane = currentLane + 1;
    if (nextLane >= mults.length) return;

    jumpStartX = chickenX;
    jumpTargetX = START_W + nextLane * LANE_W + LANE_W / 2;
    jumpProgress = 0.05;
    playTone(540 + nextLane * 65, 0.08, "triangle");

    registerTimer(setTimeout(() => {
      currentLane = nextLane;
      chickenX = jumpTargetX;
      jumpProgress = 0;

      if (currentLane < safeLanesLimit) {
        const m = mults[currentLane];
        const winVal = (currentBet * m).toFixed(1);
        document.getElementById("cr-live-mult").innerText = `${m}x`;
        document.getElementById("cr-msg").innerText = `Safe! Cash Out ₹${winVal} or Jump!`;
        const cashBtn = document.getElementById("cr-cash-btn");
        cashBtn.classList.remove("hidden");
        cashBtn.innerText = `CASH ₹${winVal}`;

        if (currentLane === mults.length - 1) {
          handleChickenCashOut();
        }
      } else {
        runState = "CRASHED";
        playTone(130, 0.28, "sawtooth");
        document.getElementById("cr-msg").innerText = "🔥 ROASTED! Fire Trap!";
        document.getElementById("cr-go-btn").innerText = "PLAY AGAIN";
        document.getElementById("cr-cash-btn").classList.add("hidden");
      }
    }, 220));
  };

  window.handleChickenCashOut = () => {
    if (runState !== "RUNNING" || currentLane < 0) return;
    const mults = RISK_MODES[risk];
    const m = mults[currentLane];
    const win = +(currentBet * m).toFixed(2);
    runState = "WON";
    RoyalEngine.creditWin(win, "Chicken Road", m >= 2.0);
    spawnCoinBurst(16);
    document.getElementById("cr-msg").innerText = `🏆 WON +₹${win}!`;
    document.getElementById("cr-go-btn").innerText = "PLAY AGAIN";
    document.getElementById("cr-cash-btn").classList.add("hidden");
  };

  function drawCRFrame() {
    const W = canvas.width;
    const H = canvas.height;
    const mults = RISK_MODES[risk];
    idleTick += 0.15;

    const desiredCam = Math.max(0, chickenX - 110);
    cameraX += (desiredCam - cameraX) * 0.14;

    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.translate(-cameraX, 0);

    ctx.fillStyle = "#334155";
    ctx.fillRect(0, 0, START_W, H);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(START_W - 4, 0, 4, H);

    for (let i = 0; i < mults.length; i++) {
      const lx = START_W + i * LANE_W;
      ctx.fillStyle = i % 2 === 0 ? "#1f2430" : "#262c3a";
      ctx.fillRect(lx, 0, LANE_W, H);

      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      ctx.moveTo(lx + LANE_W, 0);
      ctx.lineTo(lx + LANE_W, H);
      ctx.stroke();
      ctx.setLineDash([]);

      const cx = lx + LANE_W / 2;
      const cy = 112;
      const isPassed = i <= currentLane && runState !== "CRASHED";
      const isTrap = i === currentLane && runState === "CRASHED";

      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.fillStyle = isTrap ? "#e11d48" : (isPassed ? "#10b981" : "#3b090d");
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = isPassed ? "#6ee7b7" : "#facc15";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(isTrap ? "🔥" : (isPassed ? "✓" : `${mults[i]}x`), cx, cy + 4);

      if (isPassed) {
        ctx.fillStyle = "#facc15";
        ctx.fillRect(cx - 18, cy - 34, 36, 6);
      }
    }

    const finishX = START_W + mults.length * LANE_W;
    ctx.fillStyle = "#451a03";
    ctx.fillRect(finishX, 0, 90, H);
    ctx.font = "34px Arial";
    ctx.fillText("🥚", finishX + 42, 122);

    cars.forEach(car => {
      const isLaneBlocked = car.lane <= currentLane && runState === "RUNNING";
      if (!isLaneBlocked) {
        car.y += car.speed;
        if (car.y > H + 30) car.y = -30;
        if (car.y < -30) car.y = H + 30;
      } else {
        car.y = 52;
      }

      const carX = START_W + car.lane * LANE_W + LANE_W / 2;
      ctx.font = "24px Arial";
      ctx.fillText(car.emoji, carX, car.y);
    });

    let drawX = chickenX;
    let drawY = chickenY + Math.sin(idleTick) * 2.5;
    let shadowScale = 1;

    if (jumpProgress > 0 && jumpProgress < 1) {
      jumpProgress = Math.min(1, jumpProgress + 0.14);
      drawX = jumpStartX + (jumpTargetX - jumpStartX) * jumpProgress;
      const arcHeight = Math.sin(jumpProgress * Math.PI) * 26;
      drawY = chickenY - arcHeight;
      shadowScale = 1 - Math.sin(jumpProgress * Math.PI) * 0.4;
    }

    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath();
    ctx.ellipse(drawX, chickenY + 14, 13 * shadowScale, 5 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "30px Arial";
    ctx.fillText(runState === "CRASHED" ? "🍗" : "🐔", drawX, drawY + 8);

    ctx.restore();
    activeRafId = requestAnimationFrame(drawCRFrame);
  }
  activeRafId = requestAnimationFrame(drawCRFrame);
}

// ==================== 7. PLINKO ROYALE ====================
function renderPlinkoRoyale(el) {
  const PLINKO_MODES = {
    LOW: [5, 2, 1.3, 0.8, 0.5, 0.8, 1.3, 2, 5],
    MEDIUM: [15, 4, 1.8, 0.5, 0.2, 0.5, 1.8, 4, 15],
    HIGH: [100, 12, 2.5, 0.2, 0.1, 0.2, 2.5, 12, 100]
  };
  let risk = "MEDIUM";
  let balls = [];

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#4a0b15] to-[#1f0408] border-2 border-amber-400 p-2.5 text-center space-y-1.5 cabinet-glow">
        <div class="flex justify-between items-center px-1">
          <span class="text-xs font-black gold-text uppercase">PLINKO ROYALE</span>
          <div class="flex gap-1 text-[9px] font-black">
            ${["LOW", "MEDIUM", "HIGH"].map(r => `
              <button onclick="setPlinkoRisk('${r}')" id="pl-r-${r}" class="px-2 py-0.5 rounded ${r === risk ? 'gold-gradient text-[#240406]' : 'bg-black/60 text-amber-200'}">
                ${r}
              </button>
            `).join("")}
          </div>
        </div>

        <canvas id="plinko-canvas" width="350" height="215" class="w-full h-52 mx-auto block"></canvas>

        <div id="pl-buckets-row" class="grid grid-cols-9 gap-1"></div>

        <p id="pl-status" class="text-[11px] font-bold text-amber-200">Tap DROP BALL rapidly for multi-ball rain!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="dropPlinkoBall()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow-lg active:scale-95">DROP BALL</button>`
      )}
    </div>
  `;

  function drawPlinkoBuckets() {
    const buckets = PLINKO_MODES[risk];
    document.getElementById("pl-buckets-row").innerHTML = buckets.map((b, i) => `
      <div id="pl-bucket-${i}" class="py-1 rounded text-[9px] font-black ${b >= 4 ? 'bg-amber-400 text-[#240406]' : 'bg-rose-950 text-amber-200 border border-amber-500/30'}">
        ${b}x
      </div>
    `).join("");
  }
  drawPlinkoBuckets();

  window.setPlinkoRisk = (r) => {
    risk = r;
    ["LOW", "MEDIUM", "HIGH"].forEach(m => {
      document.getElementById(`pl-r-${m}`).className = m === risk ? "px-2 py-0.5 rounded gold-gradient text-[#240406]" : "px-2 py-0.5 rounded bg-black/60 text-amber-200";
    });
    drawPlinkoBuckets();
  };

  const canvas = document.getElementById("plinko-canvas");
  const ctx = canvas.getContext("2d");

  const pegs = [];
  for (let row = 0; row < 7; row++) {
    const cols = row + 3;
    const spacing = 35;
    const startX = canvas.width / 2 - ((cols - 1) * spacing) / 2;
    const y = 26 + row * 26;
    for (let c = 0; c < cols; c++) {
      pegs.push({ x: startX + c * spacing, y, glow: 0 });
    }
  }

  function drawPlinkoFrame() {
    const buckets = PLINKO_MODES[risk];
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pegs.forEach(p => {
      if (p.glow > 0) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 10 - p.glow, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(250, 204, 21, ${p.glow / 8})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        p.glow--;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.glow > 0 ? 4.8 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = p.glow > 0 ? "#ffffff" : "#facc15";
      ctx.fill();
    });

    balls = balls.filter(b => {
      b.vy += 0.24;
      b.x += b.vx;
      b.y += b.vy;
      b.trail.push({ x: b.x, y: b.y });
      if (b.trail.length > 6) b.trail.shift();

      pegs.forEach(p => {
        const dx = b.x - p.x;
        const dy = b.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 9.5) {
          p.glow = 8;
          b.vy = -Math.abs(b.vy) * 0.42;
          const targetX = 20 + b.targetIdx * 38;
          b.vx = (targetX - b.x) * 0.038 + (Math.random() - 0.5) * 1.1;
          playTone(680 + b.targetIdx * 45, 0.03, "sine");
        }
      });

      b.trail.forEach((pt, idx) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, (idx + 1) * 0.75, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 204, 21, ${idx / 12})`;
        ctx.fill();
      });

      ctx.beginPath();
      ctx.arc(b.x, b.y, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = "#fff099";
      ctx.fill();

      if (b.y >= canvas.height - 6) {
        const mult = buckets[b.targetIdx];
        const payout = +(b.bet * mult).toFixed(2);
        if (payout > 0) RoyalEngine.creditWin(payout, "Plinko Royale", mult >= 4);
        if (mult >= 2) spawnCoinBurst(12);
        document.getElementById("pl-status").innerText = `Landed in ${mult}x! Payout: ₹${payout}`;
        const bEl = document.getElementById(`pl-bucket-${b.targetIdx}`);
        if (bEl) {
          bEl.classList.add("reel-pop");
          setTimeout(() => bEl.classList.remove("reel-pop"), 300);
        }
        return false;
      }
      return true;
    });

    activeRafId = requestAnimationFrame(drawPlinkoFrame);
  }
  activeRafId = requestAnimationFrame(drawPlinkoFrame);

  window.dropPlinkoBall = () => {
    if (!RoyalEngine.placeBet(currentBet)) return;
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 3.0 });
    const targetIdx = outcome.isWin ? (Math.random() < 0.5 ? 2 : 6) : 4;
    balls.push({
      x: canvas.width / 2 + (Math.random() * 6 - 3),
      y: 8,
      vx: (Math.random() - 0.5) * 1.2,
      vy: 1,
      bet: currentBet,
      targetIdx,
      trail: []
    });
  };
}

// ==================== 8. MINES ROYALE ====================
function renderMinesRoyale(el) {
  let mineCount = 3;
  let active = false;
  let revealed = Array(25).fill(null);
  let safeClicksAllowed = 0;
  let gemsFound = 0;

  function calcMult(gems, mines) {
    if (gems === 0) return 1.0;
    const factor = 1 + (mines * 0.14) + (gems * 0.24);
    return +(Math.pow(factor, 1 + gems * 0.08)).toFixed(2);
  }

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#064e3b] via-[#0f172a] to-[#1e1b4b] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-black text-emerald-300">💣 MINES VAULT</span>
          <div class="flex items-center gap-1 text-[9px] font-black">
            <span class="text-amber-200">Mines:</span>
            ${[1, 3, 5, 10, 20].map(m => `
              <button onclick="setMinesCount(${m})" id="mn-cnt-${m}" class="px-2 py-0.5 rounded ${m === mineCount ? 'gold-gradient text-[#240406]' : 'bg-black/60 text-amber-200'}">
                ${m}
              </button>
            `).join("")}
          </div>
        </div>

        <div id="mines-grid" class="grid grid-cols-5 gap-1.5 bg-black/50 p-2 rounded-xl border border-emerald-400/30"></div>

        <div class="bg-black/60 border border-amber-500/25 rounded-xl py-1.5 px-3 flex justify-between items-center text-xs">
          <span id="mn-status" class="font-extrabold text-amber-300">Select Mines &amp; Tap START!</span>
          <span id="mn-next-mult" class="font-black text-emerald-400">Next: 1.25x</span>
        </div>
      </div>

      ${renderBetBarHTML(
        `<div class="flex gap-1.5 flex-1">
          <button id="mn-start-btn" onclick="startMinesGame()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow active:scale-95">START</button>
          <button id="mn-cash-btn" onclick="cashOutMines()" class="hidden bg-emerald-500 text-slate-950 font-black px-3 py-2.5 rounded-xl text-xs shadow active:scale-95">CASH ₹0</button>
        </div>`
      )}
    </div>
  `;

  function drawMinesGrid() {
    document.getElementById("mines-grid").innerHTML = revealed.map((state, idx) => {
      if (state === "GEM") {
        return `<button class="h-11 rounded-xl bg-emerald-600/40 border-2 border-emerald-400 flex items-center justify-center text-xl shadow-lg reel-pop">💎</button>`;
      } else if (state === "BOMB") {
        return `<button class="h-11 rounded-xl bg-rose-700/70 border-2 border-rose-400 flex items-center justify-center text-xl shadow-lg reel-pop">💣</button>`;
      } else if (state === "BOMB_DIM") {
        return `<button class="h-11 rounded-xl bg-rose-950/60 border border-rose-500/30 flex items-center justify-center text-base opacity-60">💣</button>`;
      } else {
        return `<button onclick="clickMineTile(${idx})" class="h-11 rounded-xl bg-gradient-to-b from-[#1e293b] to-[#0f172a] hover:border-amber-400 border border-amber-500/30 flex items-center justify-center text-sm font-black text-amber-400/50 active:scale-90 transition">?</button>`;
      }
    }).join("");
  }
  drawMinesGrid();

  window.setMinesCount = (m) => {
    if (active) return;
    mineCount = m;
    [1, 3, 5, 10, 20].forEach(x => {
      document.getElementById(`mn-cnt-${x}`).className = x === mineCount ? "px-2 py-0.5 rounded gold-gradient text-[#240406]" : "px-2 py-0.5 rounded bg-black/60 text-amber-200";
    });
    document.getElementById("mn-next-mult").innerText = `Next: ${calcMult(1, mineCount)}x`;
  };

  window.startMinesGame = () => {
    if (active) return;
    if (!RoyalEngine.placeBet(currentBet)) return;

    active = true;
    gemsFound = 0;
    revealed = Array(25).fill(null);

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.4, maxMult: 6.0 });
    safeClicksAllowed = outcome.isWin ? Math.min(25 - mineCount, Math.floor(Math.random() * 4) + 2) : 0;

    drawMinesGrid();
    document.getElementById("mn-status").innerText = "Tap tiles to uncover Diamonds!";
    document.getElementById("mn-next-mult").innerText = `Next: ${calcMult(1, mineCount)}x`;
    document.getElementById("mn-start-btn").classList.add("opacity-50");
    document.getElementById("mn-cash-btn").classList.add("hidden");
  };

  window.clickMineTile = (idx) => {
    if (!active || revealed[idx] !== null) return;

    if (gemsFound < safeClicksAllowed) {
      revealed[idx] = "GEM";
      gemsFound += 1;
      playTone(620 + gemsFound * 85, 0.08, "sine");

      const currM = calcMult(gemsFound, mineCount);
      const nextM = calcMult(gemsFound + 1, mineCount);
      const winVal = (currentBet * currM).toFixed(2);

      document.getElementById("mn-status").innerText = `${gemsFound} Gems Found (${currM}x)!`;
      document.getElementById("mn-next-mult").innerText = `Next: ${nextM}x`;
      const cBtn = document.getElementById("mn-cash-btn");
      cBtn.classList.remove("hidden");
      cBtn.innerText = `CASH ₹${winVal}`;
      drawMinesGrid();
    } else {
      active = false;
      revealed[idx] = "BOMB";
      let placed = 1;
      for (let i = 0; i < 25 && placed < mineCount; i++) {
        if (revealed[i] === null && Math.random() < 0.35) {
          revealed[i] = "BOMB_DIM";
          placed++;
        }
      }
      playTone(130, 0.3, "sawtooth");
      document.getElementById("mn-status").innerText = "💥 BOOM! You hit a hidden mine!";
      document.getElementById("mn-start-btn").classList.remove("opacity-50");
      document.getElementById("mn-cash-btn").classList.add("hidden");
      drawMinesGrid();
    }
  };

  window.cashOutMines = () => {
    if (!active || gemsFound === 0) return;
    active = false;
    const mult = calcMult(gemsFound, mineCount);
    const win = +(currentBet * mult).toFixed(2);
    RoyalEngine.creditWin(win, "Mines Royale", mult >= 2.0);
    spawnCoinBurst(18);
    document.getElementById("mn-status").innerText = `🏆 CASHED OUT +₹${win}!`;
    document.getElementById("mn-start-btn").classList.remove("opacity-50");
    document.getElementById("mn-cash-btn").classList.add("hidden");
  };
}

// ==================== 9. DRAGON TIGER ROYALE ====================
function renderDragonTiger(el) {
  let selectedSide = "DRAGON";
  let dealing = false;
  const roadmap = ["D", "T", "D", "D", "T", "TIE", "T", "D"];
  const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const SUITS = ["♠", "♥", "♦", "♣"];

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#7f1d1d] via-[#450a0a] to-[#1c0404] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <div class="flex items-center justify-between bg-black/50 px-2.5 py-1 rounded-xl border border-amber-500/25">
          <span class="text-[10px] font-black text-amber-300">ROADMAP:</span>
          <div id="dt-roadmap" class="flex gap-1">
            ${roadmap.map(r => `<span class="w-5 h-5 rounded-full text-[9px] font-black flex items-center justify-center ${r === 'D' ? 'bg-rose-600 text-white' : (r === 'T' ? 'bg-amber-400 text-black' : 'bg-emerald-500 text-black')}">${r}</span>`).join("")}
          </div>
        </div>

        <div class="grid grid-cols-3 items-center gap-2 py-2 bg-black/40 rounded-xl border border-amber-500/30 px-3">
          <div class="text-center space-y-1">
            <span class="text-xs font-black text-rose-400">🐉 DRAGON</span>
            <div id="dt-card-d" class="w-16 h-24 mx-auto rounded-xl bg-gradient-to-br from-rose-700 to-rose-950 border-2 border-amber-300 flex items-center justify-center text-2xl font-black shadow-xl">
              🂠
            </div>
          </div>

          <div class="text-center">
            <div class="text-xl font-black gold-text">VS</div>
            <p id="dt-status" class="text-[10px] text-amber-200 mt-1">Higher card wins!</p>
          </div>

          <div class="text-center space-y-1">
            <span class="text-xs font-black text-amber-300">🐅 TIGER</span>
            <div id="dt-card-t" class="w-16 h-24 mx-auto rounded-xl bg-gradient-to-br from-amber-600 to-amber-950 border-2 border-amber-300 flex items-center justify-center text-2xl font-black shadow-xl">
              🂠
            </div>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-1.5 text-center">
          <button onclick="pickDTSide('DRAGON')" id="dt-zone-DRAGON" class="py-2 rounded-xl border-2 border-amber-300 bg-rose-700/60 font-black text-xs text-white shadow">
            🐉 DRAGON<br/><span class="text-[10px] text-amber-200">2.00x</span>
          </button>
          <button onclick="pickDTSide('TIE')" id="dt-zone-TIE" class="py-2 rounded-xl border border-emerald-400/40 bg-emerald-950/60 font-black text-xs text-emerald-300">
            🤝 TIE<br/><span class="text-[10px] text-amber-200">9.00x</span>
          </button>
          <button onclick="pickDTSide('TIGER')" id="dt-zone-TIGER" class="py-2 rounded-xl border border-amber-400/40 bg-amber-950/60 font-black text-xs text-amber-300">
            🐅 TIGER<br/><span class="text-[10px] text-amber-200">2.00x</span>
          </button>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="dealDragonTiger()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">DEAL CARDS</button>`
      )}
    </div>
  `;

  window.pickDTSide = (side) => {
    if (dealing) return;
    selectedSide = side;
    ["DRAGON", "TIE", "TIGER"].forEach(s => {
      const btn = document.getElementById(`dt-zone-${s}`);
      if (s === side) {
        btn.classList.add("border-2", "border-amber-300", "scale-[1.03]");
      } else {
        btn.classList.remove("border-2", "border-amber-300", "scale-[1.03]");
      }
    });
    playTone(580, 0.04, "sine");
  };

  window.dealDragonTiger = () => {
    if (dealing) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    dealing = true;

    const dEl = document.getElementById("dt-card-d");
    const tEl = document.getElementById("dt-card-t");
    dEl.className = "w-16 h-24 mx-auto rounded-xl bg-gradient-to-br from-rose-700 to-rose-950 border-2 border-amber-300 flex items-center justify-center text-2xl font-black shadow-xl";
    tEl.className = "w-16 h-24 mx-auto rounded-xl bg-gradient-to-br from-amber-600 to-amber-950 border-2 border-amber-300 flex items-center justify-center text-2xl font-black shadow-xl";
    dEl.innerText = "🂠";
    tEl.innerText = "🂠";
    document.getElementById("dt-status").innerText = "Dealing cards...";

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 2.0, maxMult: 9.0 });
    let dIdx = Math.floor(Math.random() * 13);
    let tIdx = Math.floor(Math.random() * 13);

    if (outcome.isWin) {
      if (selectedSide === "DRAGON") { dIdx = Math.max(4, dIdx); tIdx = Math.floor(Math.random() * dIdx); }
      else if (selectedSide === "TIGER") { tIdx = Math.max(4, tIdx); dIdx = Math.floor(Math.random() * tIdx); }
      else { tIdx = dIdx; }
    } else {
      if (selectedSide === "DRAGON") { tIdx = Math.max(3, tIdx); dIdx = Math.floor(Math.random() * tIdx); }
      else if (selectedSide === "TIGER") { dIdx = Math.max(3, dIdx); tIdx = Math.floor(Math.random() * dIdx); }
      else if (dIdx === tIdx) { tIdx = (dIdx + 2) % 13; }
    }

    const dSuit = SUITS[Math.floor(Math.random() * 4)];
    const tSuit = SUITS[Math.floor(Math.random() * 4)];

    registerTimer(setTimeout(() => {
      playTone(480, 0.06, "triangle");
      dEl.className = `w-16 h-24 mx-auto rounded-xl bg-white border-2 border-amber-400 flex flex-col items-center justify-center text-xl font-black shadow-xl reel-pop ${dSuit === '♥' || dSuit === '♦' ? 'text-rose-600' : 'text-slate-900'}`;
      dEl.innerHTML = `<span>${RANKS[dIdx]}</span><span>${dSuit}</span>`;
    }, 300));

    registerTimer(setTimeout(() => {
      playTone(620, 0.06, "triangle");
      tEl.className = `w-16 h-24 mx-auto rounded-xl bg-white border-2 border-amber-400 flex flex-col items-center justify-center text-xl font-black shadow-xl reel-pop ${tSuit === '♥' || tSuit === '♦' ? 'text-rose-600' : 'text-slate-900'}`;
      tEl.innerHTML = `<span>${RANKS[tIdx]}</span><span>${tSuit}</span>`;

      const winner = dIdx > tIdx ? "DRAGON" : (tIdx > dIdx ? "TIGER" : "TIE");
      roadmap.unshift(winner === "DRAGON" ? "D" : (winner === "TIGER" ? "T" : "TIE"));
      document.getElementById("dt-roadmap").innerHTML = roadmap.slice(0, 8).map(r => `<span class="w-5 h-5 rounded-full text-[9px] font-black flex items-center justify-center ${r === 'D' ? 'bg-rose-600 text-white' : (r === 'T' ? 'bg-amber-400 text-black' : 'bg-emerald-500 text-black')}">${r}</span>`).join("");

      if (winner === selectedSide) {
        const mult = selectedSide === "TIE" ? 9.0 : 2.0;
        const payout = +(currentBet * mult).toFixed(2);
        RoyalEngine.creditWin(payout, "Dragon Tiger", mult >= 5);
        spawnCoinBurst(16);
        document.getElementById("dt-status").innerText = `${winner} WINS +₹${payout}!`;
      } else {
        document.getElementById("dt-status").innerText = `${winner} won! Try next hand.`;
      }
      dealing = false;
    }, 750));
  };
}

// ==================== 10. ANDAR BAHAR DELUXE ====================
function renderAndarBahar(el) {
  let chosenSide = "ANDAR";
  let dealing = false;
  const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const SUITS = ["♠", "♥", "♦", "♣"];

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#311042] via-[#1e092b] to-[#12041a] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <div class="text-center">
          <span class="text-[10px] font-black bg-amber-400 text-[#240406] px-3 py-0.5 rounded-full uppercase">ANDAR BAHAR ROYAL</span>
        </div>

        <div class="grid grid-cols-3 gap-2 items-center bg-black/50 p-2.5 rounded-xl border border-amber-500/30 text-center">
          <div>
            <p class="text-[10px] font-black text-sky-300 mb-1">ANDAR</p>
            <div id="ab-card-andar" class="w-16 h-22 mx-auto rounded-xl bg-sky-950/60 border border-sky-400/40 flex flex-col items-center justify-center text-lg font-black text-white">
              --
            </div>
          </div>

          <div>
            <p class="text-[10px] font-black text-amber-300 mb-1">JOKER</p>
            <div id="ab-card-joker" class="w-16 h-22 mx-auto rounded-xl bg-white border-2 border-amber-400 flex flex-col items-center justify-center text-xl font-black text-rose-600 shadow-lg">
              <span>K</span><span>♥</span>
            </div>
          </div>

          <div>
            <p class="text-[10px] font-black text-rose-300 mb-1">BAHAR</p>
            <div id="ab-card-bahar" class="w-16 h-22 mx-auto rounded-xl bg-rose-950/60 border border-rose-400/40 flex flex-col items-center justify-center text-lg font-black text-white">
              --
            </div>
          </div>
        </div>

        <p id="ab-status" class="text-center text-xs font-extrabold text-amber-300">Pick ANDAR or BAHAR to match Joker!</p>

        <div class="grid grid-cols-2 gap-2">
          <button onclick="pickABSide('ANDAR')" id="ab-btn-ANDAR" class="py-2 rounded-xl border-2 border-amber-300 bg-sky-700/70 font-black text-xs text-white">
            ANDAR (1.90x)
          </button>
          <button onclick="pickABSide('BAHAR')" id="ab-btn-BAHAR" class="py-2 rounded-xl border border-rose-400/40 bg-rose-950/70 font-black text-xs text-rose-200">
            BAHAR (2.00x)
          </button>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="startAndarBahar()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">DEAL</button>`
      )}
    </div>
  `;

  window.pickABSide = (s) => {
    if (dealing) return;
    chosenSide = s;
    document.getElementById("ab-btn-ANDAR").className = s === "ANDAR" ? "py-2 rounded-xl border-2 border-amber-300 bg-sky-700/70 font-black text-xs text-white" : "py-2 rounded-xl border border-sky-400/40 bg-sky-950/70 font-black text-xs text-sky-200";
    document.getElementById("ab-btn-BAHAR").className = s === "BAHAR" ? "py-2 rounded-xl border-2 border-amber-300 bg-rose-700/70 font-black text-xs text-white" : "py-2 rounded-xl border border-rose-400/40 bg-rose-950/70 font-black text-xs text-rose-200";
    playTone(580, 0.04, "sine");
  };

  window.startAndarBahar = () => {
    if (dealing) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    dealing = true;

    const jokerRank = RANKS[Math.floor(Math.random() * RANKS.length)];
    const jokerSuit = SUITS[Math.floor(Math.random() * 4)];
    const jEl = document.getElementById("ab-card-joker");
    jEl.className = `w-16 h-22 mx-auto rounded-xl bg-white border-2 border-amber-400 flex flex-col items-center justify-center text-xl font-black shadow-lg reel-pop ${jokerSuit === '♥' || jokerSuit === '♦' ? 'text-rose-600' : 'text-slate-900'}`;
    jEl.innerHTML = `<span>${jokerRank}</span><span>${jokerSuit}</span>`;

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.9, maxMult: 2.0 });
    const winSide = outcome.isWin ? chosenSide : (chosenSide === "ANDAR" ? "BAHAR" : "ANDAR");

    let step = 0;
    const totalDeals = winSide === "ANDAR" ? 5 : 6;

    const dealTimer = registerTimer(setInterval(() => {
      step++;
      const isAndarTurn = step % 2 === 1;
      const isFinalMatch = step === totalDeals;
      const rank = isFinalMatch ? jokerRank : RANKS.filter(r => r !== jokerRank)[Math.floor(Math.random() * 12)];
      const suit = SUITS[Math.floor(Math.random() * 4)];

      const targetBox = document.getElementById(isAndarTurn ? "ab-card-andar" : "ab-card-bahar");
      targetBox.className = `w-16 h-22 mx-auto rounded-xl bg-white border-2 ${isFinalMatch ? 'border-emerald-400' : 'border-amber-300'} flex flex-col items-center justify-center text-xl font-black shadow reel-pop ${suit === '♥' || suit === '♦' ? 'text-rose-600' : 'text-slate-900'}`;
      targetBox.innerHTML = `<span>${rank}</span><span>${suit}</span>`;
      playTone(isAndarTurn ? 460 : 540, 0.05, "triangle");

      if (isFinalMatch) {
        clearInterval(dealTimer);
        dealing = false;
        if (winSide === chosenSide) {
          const mult = chosenSide === "ANDAR" ? 1.9 : 2.0;
          const payout = +(currentBet * mult).toFixed(2);
          RoyalEngine.creditWin(payout, "Andar Bahar", false);
          spawnCoinBurst(14);
          document.getElementById("ab-status").innerText = `${winSide} MATCHED! Won +₹${payout}!`;
        } else {
          document.getElementById("ab-status").innerText = `Joker matched on ${winSide}! Try again.`;
        }
      }
    }, 260));
  };
}

// ==================== 11. 7 UP DOWN ====================
function renderSevenUpDown(el) {
  let betZone = "UP";
  let rolling = false;
  let die1 = 4;
  let die2 = 5;
  let rollTick = 0;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#581c87] via-[#2e1065] to-[#14052e] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <canvas id="dice-canvas" width="360" height="150" class="w-full h-36 rounded-xl bg-black/50 border border-amber-400/30 block"></canvas>

        <p id="ud-status" class="text-center text-xs font-extrabold text-amber-300">Predict Dice Total: 2-6, Lucky 7, or 8-12!</p>

        <div class="grid grid-cols-3 gap-1.5 text-center">
          <button onclick="pickUDZone('DOWN')" id="ud-z-DOWN" class="py-2 rounded-xl border border-amber-400/40 bg-black/50 font-black text-xs text-sky-300">
            2–6 DOWN<br/><span class="text-[10px] text-amber-200">2.00x</span>
          </button>
          <button onclick="pickUDZone('SEVEN')" id="ud-z-SEVEN" class="py-2 rounded-xl border border-amber-400/40 bg-black/50 font-black text-xs text-amber-300">
            LUCKY 7<br/><span class="text-[10px] text-emerald-300">5.00x</span>
          </button>
          <button onclick="pickUDZone('UP')" id="ud-z-UP" class="py-2 rounded-xl border-2 border-amber-300 bg-amber-500/30 font-black text-xs text-white">
            8–12 UP<br/><span class="text-[10px] text-amber-200">2.00x</span>
          </button>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="rollSevenUpDown()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">ROLL DICE</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("dice-canvas");
  const ctx = canvas.getContext("2d");

  function drawSingleDie(cx, cy, size, val, angle) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    ctx.fillStyle = "#fffbeb";
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 3;
    drawCoreRoundRect(ctx, -size / 2, -size / 2, size, size, 12);
    ctx.fill();
    ctx.stroke();

    const pips = {
      1: [[0, 0]],
      2: [[-14, -14], [14, 14]],
      3: [[-14, -14], [0, 0], [14, 14]],
      4: [[-14, -14], [14, -14], [-14, 14], [14, 14]],
      5: [[-14, -14], [14, -14], [0, 0], [-14, 14], [14, 14]],
      6: [[-14, -15], [14, -15], [-14, 0], [14, 0], [-14, 15], [14, 15]]
    };

    (pips[val] || pips[1]).forEach(([px, py]) => {
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fillStyle = val === 1 || val === 4 ? "#dc2626" : "#1e1b4b";
      ctx.fill();
    });

    ctx.restore();
  }

  function drawDiceFrame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (rolling) {
      rollTick += 0.35;
      const bounce = Math.abs(Math.sin(rollTick)) * 18;
      drawSingleDie(130, 78 - bounce, 64, (Math.floor(rollTick * 2) % 6) + 1, Math.sin(rollTick) * 0.4);
      drawSingleDie(230, 78 - bounce, 64, (Math.floor(rollTick * 3) % 6) + 1, -Math.sin(rollTick) * 0.4);
    } else {
      drawSingleDie(130, 78, 64, die1, 0);
      drawSingleDie(230, 78, 64, die2, 0);
    }
    activeRafId = requestAnimationFrame(drawDiceFrame);
  }
  activeRafId = requestAnimationFrame(drawDiceFrame);

  window.pickUDZone = (z) => {
    if (rolling) return;
    betZone = z;
    ["DOWN", "SEVEN", "UP"].forEach(k => {
      const btn = document.getElementById(`ud-z-${k}`);
      btn.className = k === z
        ? "py-2 rounded-xl border-2 border-amber-300 bg-amber-500/30 font-black text-xs text-white"
        : "py-2 rounded-xl border border-amber-400/40 bg-black/50 font-black text-xs text-amber-200";
    });
    playTone(600, 0.04, "sine");
  };

  window.rollSevenUpDown = () => {
    if (rolling) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    rolling = true;
    playTone(440, 0.08, "triangle");

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 2.0, maxMult: 5.0 });
    registerTimer(setTimeout(() => {
      rolling = false;
      if (outcome.isWin) {
        if (betZone === "SEVEN") { die1 = 4; die2 = 3; }
        else if (betZone === "DOWN") { die1 = 2; die2 = 3; }
        else { die1 = 5; die2 = 4; }
      } else {
        if (betZone === "DOWN") { die1 = 5; die2 = 4; }
        else { die1 = 2; die2 = 2; }
      }

      const total = die1 + die2;
      const resultZone = total < 7 ? "DOWN" : (total > 7 ? "UP" : "SEVEN");
      if (resultZone === betZone) {
        const mult = betZone === "SEVEN" ? 5.0 : 2.0;
        const win = +(currentBet * mult).toFixed(2);
        RoyalEngine.creditWin(win, "7 Up Down", mult >= 5);
        spawnCoinBurst(14);
        document.getElementById("ud-status").innerText = `TOTAL ${total} (${resultZone})! Won +₹${win}!`;
      } else {
        document.getElementById("ud-status").innerText = `Total ${total} (${resultZone})! Try again.`;
      }
    }, 650));
  };
}

// ==================== 12. WINGO 30S ====================
function renderWinGo(el) {
  let selectedPick = "GREEN";
  let timeLeft = 30;
  let periodId = 2026112601;
  const results = [
    { num: 7, color: "GREEN" },
    { num: 2, color: "RED" },
    { num: 5, color: "VIOLET" },
    { num: 8, color: "RED" }
  ];

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#064e3b] via-[#1e1b4b] to-[#170305] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <div class="flex items-center justify-between bg-black/50 px-3 py-1.5 rounded-xl border border-amber-400/30">
          <div>
            <p class="text-[9px] text-amber-200/70">Period: <span id="wg-period">${periodId}</span></p>
            <p class="text-xs font-black text-amber-300">Pick: <span id="wg-pick-lbl">GREEN (2x)</span></p>
          </div>
          <div class="flex items-center gap-2">
            <span id="wg-timer" class="font-mono text-base font-black bg-amber-400 text-[#240406] px-2.5 py-0.5 rounded-lg">00:30</span>
            <button onclick="drawWinGoNow()" class="bg-emerald-500 text-slate-950 font-black text-[10px] px-2.5 py-1.5 rounded-lg shadow">⚡ DRAW</button>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-1.5 text-center text-xs font-black">
          <button onclick="selectWinGoPick('GREEN', '2x')" class="py-2 rounded-xl bg-emerald-600 text-white shadow">GREEN 2x</button>
          <button onclick="selectWinGoPick('VIOLET', '4.5x')" class="py-2 rounded-xl bg-purple-600 text-white shadow">VIOLET 4.5x</button>
          <button onclick="selectWinGoPick('RED', '2x')" class="py-2 rounded-xl bg-rose-600 text-white shadow">RED 2x</button>
        </div>

        <div class="grid grid-cols-5 gap-1.5 bg-black/40 p-2 rounded-xl">
          ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `
            <button onclick="selectWinGoPick('${n}', '9x')" class="h-8 rounded-full font-black text-xs text-white border border-white/30 ${n === 0 || n === 5 ? 'bg-gradient-to-r from-purple-600 to-amber-500' : (n % 2 === 1 ? 'bg-emerald-600' : 'bg-rose-600')}">
              ${n}
            </button>
          `).join("")}
        </div>

        <div id="wg-history" class="flex items-center justify-between bg-black/50 px-2.5 py-1 rounded-xl text-[10px]">
          <span class="text-amber-200/70">Recent:</span>
          <div class="flex gap-1.5">
            ${results.map(r => `<span class="px-2 py-0.5 rounded-full font-black ${r.color === 'GREEN' ? 'bg-emerald-600' : (r.color === 'RED' ? 'bg-rose-600' : 'bg-purple-600')}">${r.num}</span>`).join("")}
          </div>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="drawWinGoNow()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">BET &amp; DRAW</button>`
      )}
    </div>
  `;

  window.selectWinGoPick = (pick, multStr) => {
    selectedPick = pick;
    document.getElementById("wg-pick-lbl").innerText = `${pick} (${multStr})`;
    playTone(620, 0.04, "sine");
  };

  window.drawWinGoNow = () => {
    if (!RoyalEngine.placeBet(currentBet)) return;

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 2.0, maxMult: 9.0 });
    let drawnNum = Math.floor(Math.random() * 10);

    if (outcome.isWin) {
      if (!isNaN(Number(selectedPick))) drawnNum = Number(selectedPick);
      else if (selectedPick === "GREEN") drawnNum = [1, 3, 7, 9][Math.floor(Math.random() * 4)];
      else if (selectedPick === "RED") drawnNum = [2, 4, 6, 8][Math.floor(Math.random() * 4)];
      else drawnNum = 5;
    } else {
      if (selectedPick === "GREEN") drawnNum = 2;
      else if (selectedPick === "RED") drawnNum = 1;
      else drawnNum = (Number(selectedPick) + 3) % 10;
    }

    const drawnColor = drawnNum === 0 || drawnNum === 5 ? "VIOLET" : (drawnNum % 2 === 1 ? "GREEN" : "RED");
    results.unshift({ num: drawnNum, color: drawnColor });
    periodId++;
    timeLeft = 30;
    document.getElementById("wg-period").innerText = periodId;
    document.getElementById("wg-history").innerHTML = `
      <span class="text-amber-200/70">Recent:</span>
      <div class="flex gap-1.5">
        ${results.slice(0, 5).map(r => `<span class="px-2 py-0.5 rounded-full font-black ${r.color === 'GREEN' ? 'bg-emerald-600' : (r.color === 'RED' ? 'bg-rose-600' : 'bg-purple-600')}">${r.num}</span>`).join("")}
      </div>
    `;

    const isNumWin = String(drawnNum) === selectedPick;
    const isColorWin = drawnColor === selectedPick;
    if (isNumWin || isColorWin) {
      const mult = isNumWin ? 9.0 : (selectedPick === "VIOLET" ? 4.5 : 2.0);
      const payout = +(currentBet * mult).toFixed(2);
      RoyalEngine.creditWin(payout, "WinGo 30s", mult >= 4.5);
      spawnCoinBurst(16);
      alert(`Result: ${drawnNum} (${drawnColor}) — You Won +₹${payout}!`);
    } else {
      playTone(180, 0.15, "sawtooth");
    }
  };

  registerTimer(setInterval(() => {
    timeLeft = timeLeft > 1 ? timeLeft - 1 : 30;
    const tEl = document.getElementById("wg-timer");
    if (tEl) tEl.innerText = `00:${String(timeLeft).padStart(2, "0")}`;
  }, 1000));
}

// ==================== 13. ZEUS LIGHTNING 1000 ====================
function renderZeusLightning(el) {
  const ZEUS_ICONS = ["⚡", "👑", "🏛️", "🏺", "💍", "💎"];
  let lightningFlash = 0;
  let spinning = false;
  let orbBadge = "";
  let grid = Array(20).fill(0).map((_, i) => ZEUS_ICONS[i % ZEUS_ICONS.length]);

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#0c4a6e] via-[#1e1b4b] to-[#170305] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <canvas id="zeus-canvas" width="360" height="225" class="w-full h-52 rounded-xl bg-[#09152b] border border-sky-400/40 block"></canvas>

        <div class="bg-black/50 border border-amber-500/25 rounded-xl py-1.5 px-3 flex justify-between items-center text-xs">
          <span id="zs-status" class="font-extrabold text-sky-300">Zeus drops up to 500X Lightning Orbs!</span>
          <span id="zs-win-lbl" class="font-black text-emerald-400">WIN: ₹0.00</span>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinZeusOlympus()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">SPIN ⚡</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("zeus-canvas");
  const ctx = canvas.getContext("2d");

  function drawZeusFrame() {
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.font = "26px Arial";
    ctx.textAlign = "left";
    ctx.fillText("🧔‍♂️⚡", 12, 28);
    ctx.fillStyle = "#fde047";
    ctx.font = "900 12px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(orbBadge ? `MULTIPLIER ORB: ${orbBadge}` : "OLYMPUS 1000X", W - 14, 24);

    const cw = 63;
    const ch = 43;
    for (let i = 0; i < 20; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const x = 12 + col * 68;
      const y = 38 + row * 46;

      ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
      ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
      ctx.lineWidth = 1.2;
      drawCoreRoundRect(ctx, x, y, cw, ch, 8);
      ctx.fill();
      ctx.stroke();

      ctx.font = "22px Arial";
      ctx.textAlign = "center";
      ctx.fillText(grid[i], x + cw / 2, y + 29);
    }

    if (lightningFlash > 0) {
      ctx.strokeStyle = `rgba(253, 224, 71, ${lightningFlash / 12})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(180, 10);
      ctx.lineTo(155, 85);
      ctx.lineTo(195, 115);
      ctx.lineTo(165, 210);
      ctx.stroke();
      lightningFlash--;
    }

    activeRafId = requestAnimationFrame(drawZeusFrame);
  }
  activeRafId = requestAnimationFrame(drawZeusFrame);

  window.spinZeusOlympus = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    playTone(560, 0.08, "sawtooth");

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 6.0 });
    grid = Array(20).fill(0).map(() => ZEUS_ICONS[Math.floor(Math.random() * ZEUS_ICONS.length)]);

    if (outcome.isWin) {
      lightningFlash = 12;
      orbBadge = `${outcome.multiplier}X`;
      grid[6] = "⚡"; grid[7] = "⚡"; grid[8] = "⚡";
      RoyalEngine.creditWin(outcome.winAmount, "Zeus 1000", outcome.multiplier >= 2.2);
      spawnCoinBurst(18);
      document.getElementById("zs-status").innerText = `ZEUS STRIKE ${outcome.multiplier}X (+₹${outcome.winAmount})!`;
      document.getElementById("zs-win-lbl").innerText = `WIN: +₹${outcome.winAmount}`;
    } else {
      orbBadge = "";
      document.getElementById("zs-status").innerText = "Spin again to summon Zeus Lightning!";
      document.getElementById("zs-win-lbl").innerText = "WIN: ₹0.00";
    }
    spinning = false;
  };
}
