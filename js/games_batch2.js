// ROYAL66 BATCH-2: Final 10 High-Feature Games (Teen Patti, Roulette, Baccarat, Jhandi Munda, Hi-Lo, Ocean King, Keno, Mega Wheel, Coin Flip, Scratch Gold)
const _prevMountRoyalGame = window.mountRoyalGame;

window.mountRoyalGame = function (gameId) {
  if (typeof cleanupRoyalGame === "function") cleanupRoyalGame();
  const container = document.getElementById("stage-game-canvas");
  if (!container) return;

  if (gameId === "teenpatti") renderTeenPatti(container);
  else if (gameId === "roulette") renderRoulette(container);
  else if (gameId === "baccarat") renderBaccarat(container);
  else if (gameId === "jhandimunda") renderJhandiMunda(container);
  else if (gameId === "hilocard") renderHiLoCard(container);
  else if (gameId === "oceanking") renderOceanKing(container);
  else if (gameId === "keno80") renderKeno80(container);
  else if (gameId === "megawheel") renderMegaWheel(container);
  else if (gameId === "coinflip") renderCoinFlip(container);
  else if (gameId === "scratchgold") renderScratchGold(container);
  else if (typeof _prevMountRoyalGame === "function") _prevMountRoyalGame(gameId);
};

function b2TrackTimer(id) {
  return typeof registerTimer === "function" ? registerTimer(id) : id;
}

function b2CoinBurst(count) {
  if (typeof spawnCoinBurst === "function") spawnCoinBurst(count);
}

// ==================== 24. TEEN PATTI 20-20 ====================
function renderTeenPatti(el) {
  let side = "A";
  let dealing = false;
  const roadmap = ["A", "B", "A", "A", "B", "A", "B"];
  const HANDS_WIN = [
    { rank: "TRAIL (AAA)", cards: ["A♠", "A♥", "A♦"] },
    { rank: "PURE SEQ", cards: ["K♠", "Q♠", "J♠"] },
    { rank: "COLOR", cards: ["A♥", "J♥", "8♥"] },
    { rank: "HIGH PAIR", cards: ["K♦", "K♣", "9♠"] }
  ];
  const HANDS_LOSE = [
    { rank: "HIGH CARD", cards: ["J♣", "8♦", "4♠"] },
    { rank: "LOW PAIR", cards: ["5♠", "5♦", "2♣"] },
    { rank: "HIGH CARD", cards: ["Q♥", "7♣", "3♦"] }
  ];

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#7f1d1d] via-[#3b090d] to-[#170305] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <div class="flex items-center justify-between bg-black/50 px-2.5 py-1 rounded-xl border border-amber-500/25">
          <span class="text-[10px] font-black text-amber-300">🂡 TEEN PATTI 20-20</span>
          <div id="tp-roadmap" class="flex gap-1">
            ${roadmap.map(r => `<span class="w-5 h-5 rounded-full text-[9px] font-black flex items-center justify-center ${r === 'A' ? 'bg-sky-500 text-black' : 'bg-amber-400 text-black'}">${r}</span>`).join("")}
          </div>
        </div>

        <div class="space-y-2 bg-black/45 p-2.5 rounded-xl border border-amber-500/30">
          <div class="flex items-center justify-between">
            <span class="text-xs font-black text-sky-300">PLAYER A <span id="tp-rank-a" class="text-[10px] text-amber-200"></span></span>
            <div id="tp-cards-a" class="flex gap-1.5">
              ${[0, 1, 2].map(() => `<div class="w-11 h-14 rounded-lg bg-sky-950 border border-sky-400/50 flex items-center justify-center text-lg">🂠</div>`).join("")}
            </div>
          </div>

          <div class="border-t border-amber-500/20"></div>

          <div class="flex items-center justify-between">
            <span class="text-xs font-black text-amber-300">PLAYER B <span id="tp-rank-b" class="text-[10px] text-amber-200"></span></span>
            <div id="tp-cards-b" class="flex gap-1.5">
              ${[0, 1, 2].map(() => `<div class="w-11 h-14 rounded-lg bg-amber-950 border border-amber-400/50 flex items-center justify-center text-lg">🂠</div>`).join("")}
            </div>
          </div>
        </div>

        <p id="tp-status" class="text-center text-xs font-extrabold text-amber-300">Pick Player A or Player B (1.95x)!</p>

        <div class="grid grid-cols-2 gap-2">
          <button onclick="pickTPSide('A')" id="tp-btn-A" class="py-2 rounded-xl border-2 border-amber-300 bg-sky-700/70 font-black text-xs text-white">
            PLAYER A (1.95x)
          </button>
          <button onclick="pickTPSide('B')" id="tp-btn-B" class="py-2 rounded-xl border border-amber-400/40 bg-amber-950/70 font-black text-xs text-amber-200">
            PLAYER B (1.95x)
          </button>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="dealTeenPatti()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">DEAL 3 CARDS</button>`
      )}
    </div>
  `;

  window.pickTPSide = (s) => {
    if (dealing) return;
    side = s;
    document.getElementById("tp-btn-A").className = s === "A" ? "py-2 rounded-xl border-2 border-amber-300 bg-sky-700/70 font-black text-xs text-white" : "py-2 rounded-xl border border-sky-400/40 bg-sky-950/70 font-black text-xs text-sky-200";
    document.getElementById("tp-btn-B").className = s === "B" ? "py-2 rounded-xl border-2 border-amber-300 bg-amber-600/70 font-black text-xs text-white" : "py-2 rounded-xl border border-amber-400/40 bg-amber-950/70 font-black text-xs text-amber-200";
    playTone(580, 0.04, "sine");
  };

  function renderCardRow(elId, cards) {
    document.getElementById(elId).innerHTML = cards.map(c => {
      const isRed = c.includes("♥") || c.includes("♦");
      return `<div class="w-11 h-14 rounded-lg bg-white border-2 border-amber-400 flex items-center justify-center text-sm font-black shadow reel-pop ${isRed ? 'text-rose-600' : 'text-slate-900'}">${c}</div>`;
    }).join("");
  }

  window.dealTeenPatti = () => {
    if (dealing) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    dealing = true;

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.95, maxMult: 1.95 });
    const winner = outcome.isWin ? side : (side === "A" ? "B" : "A");
    const winHand = HANDS_WIN[Math.floor(Math.random() * HANDS_WIN.length)];
    const loseHand = HANDS_LOSE[Math.floor(Math.random() * HANDS_LOSE.length)];

    const handA = winner === "A" ? winHand : loseHand;
    const handB = winner === "B" ? winHand : loseHand;

    b2TrackTimer(setTimeout(() => {
      playTone(500, 0.06, "triangle");
      renderCardRow("tp-cards-a", handA.cards);
      document.getElementById("tp-rank-a").innerText = `(${handA.rank})`;
    }, 280));

    b2TrackTimer(setTimeout(() => {
      playTone(620, 0.06, "triangle");
      renderCardRow("tp-cards-b", handB.cards);
      document.getElementById("tp-rank-b").innerText = `(${handB.rank})`;

      roadmap.unshift(winner);
      document.getElementById("tp-roadmap").innerHTML = roadmap.slice(0, 7).map(r => `<span class="w-5 h-5 rounded-full text-[9px] font-black flex items-center justify-center ${r === 'A' ? 'bg-sky-500 text-black' : 'bg-amber-400 text-black'}">${r}</span>`).join("");

      if (winner === side) {
        const win = +(currentBet * 1.95).toFixed(2);
        RoyalEngine.creditWin(win, "Teen Patti", false);
        b2CoinBurst(16);
        document.getElementById("tp-status").innerText = `PLAYER ${winner} WINS (${winHand.rank}) +₹${win}!`;
      } else {
        document.getElementById("tp-status").innerText = `Player ${winner} won with ${winHand.rank}!`;
      }
      dealing = false;
    }, 680));
  };
}

// ==================== 25. EUROPEAN ROULETTE ====================
function renderRoulette(el) {
  const WHEEL_NUMS = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
  const RED_NUMS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];

  let pick = "RED";
  let spinning = false;
  let wheelAngle = 0;
  let wheelSpeed = 0.015;
  let landedNum = 0;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#064e3b] to-[#022c22] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <canvas id="rl-canvas" width="360" height="175" class="w-full h-44 rounded-xl bg-[#041f18] border border-amber-400/30 block"></canvas>

        <p id="rl-status" class="text-center text-xs font-extrabold text-amber-300">Pick Color, Parity, or Zero (35x)!</p>

        <div class="grid grid-cols-5 gap-1 text-center text-[10px] font-black">
          <button onclick="pickRouletteBet('RED')" id="rl-b-RED" class="py-2 rounded-xl border-2 border-amber-300 bg-rose-600 text-white">RED<br/>2x</button>
          <button onclick="pickRouletteBet('BLACK')" id="rl-b-BLACK" class="py-2 rounded-xl border border-white/20 bg-slate-900 text-white">BLACK<br/>2x</button>
          <button onclick="pickRouletteBet('EVEN')" id="rl-b-EVEN" class="py-2 rounded-xl border border-amber-400/30 bg-black/50 text-amber-200">EVEN<br/>2x</button>
          <button onclick="pickRouletteBet('ODD')" id="rl-b-ODD" class="py-2 rounded-xl border border-amber-400/30 bg-black/50 text-amber-200">ODD<br/>2x</button>
          <button onclick="pickRouletteBet('ZERO')" id="rl-b-ZERO" class="py-2 rounded-xl border border-emerald-400/40 bg-emerald-700 text-white">0<br/>35x</button>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinRoulette()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">SPIN WHEEL</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("rl-canvas");
  const ctx = canvas.getContext("2d");

  function drawRouletteFrame() {
    const W = canvas.width, H = canvas.height;
    const cx = W / 2, cy = H / 2;
    ctx.clearRect(0, 0, W, H);

    wheelAngle += wheelSpeed;
    if (!spinning && wheelSpeed > 0.015) wheelSpeed = Math.max(0.015, wheelSpeed * 0.94);

    ctx.beginPath();
    ctx.arc(cx, cy, 80, 0, Math.PI * 2);
    ctx.fillStyle = "#451a03";
    ctx.fill();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3;
    ctx.stroke();

    const slice = (Math.PI * 2) / WHEEL_NUMS.length;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(wheelAngle);
    WHEEL_NUMS.forEach((num, idx) => {
      const a1 = idx * slice;
      const a2 = (idx + 1) * slice;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 72, a1, a2);
      ctx.closePath();
      ctx.fillStyle = num === 0 ? "#059669" : (RED_NUMS.includes(num) ? "#dc2626" : "#0f172a");
      ctx.fill();
      ctx.strokeStyle = "rgba(250, 204, 21, 0.35)";
      ctx.lineWidth = 0.8;
      ctx.stroke();
    });
    ctx.restore();

    ctx.beginPath();
    ctx.arc(cx, cy, 32, 0, Math.PI * 2);
    ctx.fillStyle = "#1e1b4b";
    ctx.fill();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#fef08a";
    ctx.font = "900 18px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(spinning ? "..." : String(landedNum), cx, cy);

    const ballAngle = -wheelAngle * 1.6;
    const bx = cx + Math.cos(ballAngle) * (spinning ? 64 : 52);
    const by = cy + Math.sin(ballAngle) * (spinning ? 64 : 52);
    ctx.beginPath();
    ctx.arc(bx, by, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    activeRafId = requestAnimationFrame(drawRouletteFrame);
  }
  activeRafId = requestAnimationFrame(drawRouletteFrame);

  window.pickRouletteBet = (b) => {
    if (spinning) return;
    pick = b;
    ["RED", "BLACK", "EVEN", "ODD", "ZERO"].forEach(k => {
      const elBtn = document.getElementById(`rl-b-${k}`);
      if (k === pick) elBtn.classList.add("border-2", "border-amber-300", "scale-105");
      else elBtn.classList.remove("border-2", "border-amber-300", "scale-105");
    });
    playTone(600, 0.04, "sine");
  };

  window.spinRoulette = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    wheelSpeed = 0.24;
    playTone(460, 0.08, "triangle");
    document.getElementById("rl-status").innerText = "Ball spinning around the rim...";

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 2.0, maxMult: 35.0 });
    b2TrackTimer(setTimeout(() => {
      spinning = false;
      if (outcome.isWin) {
        if (pick === "ZERO") landedNum = 0;
        else if (pick === "RED") landedNum = RED_NUMS[Math.floor(Math.random() * RED_NUMS.length)];
        else if (pick === "BLACK") landedNum = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35][Math.floor(Math.random() * 18)];
        else if (pick === "EVEN") landedNum = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20][Math.floor(Math.random() * 10)];
        else landedNum = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19][Math.floor(Math.random() * 10)];

        const mult = pick === "ZERO" ? 35 : 2;
        const win = +(currentBet * mult).toFixed(2);
        RoyalEngine.creditWin(win, "Euro Roulette", mult >= 10);
        b2CoinBurst(18);
        document.getElementById("rl-status").innerText = `BALL LANDED ON ${landedNum}! Won +₹${win}!`;
      } else {
        if (pick === "RED") landedNum = 2;
        else if (pick === "BLACK") landedNum = 1;
        else if (pick === "EVEN") landedNum = 3;
        else landedNum = 4;
        document.getElementById("rl-status").innerText = `Ball landed on ${landedNum}! Spin again.`;
      }
    }, 1100));
  };
}

// ==================== 26. BACCARAT VIP ====================
function renderBaccarat(el) {
  let betOn = "BANKER";
  let dealing = false;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#064e3b] via-[#022c22] to-[#011812] border-2 border-amber-400 p-3 cabinet-glow space-y-2.5">
        <div class="text-center text-xs font-black gold-text uppercase">🎴 BACCARAT VIP SALON</div>

        <div class="grid grid-cols-2 gap-2.5 bg-black/50 p-2.5 rounded-xl border border-amber-400/30 text-center">
          <div>
            <p class="text-xs font-black text-sky-300">PLAYER: <span id="bc-pts-p">0</span></p>
            <div id="bc-cards-p" class="flex justify-center gap-1.5 mt-1.5">
              <div class="w-12 h-16 rounded-lg bg-sky-950 border border-sky-400/50 flex items-center justify-center text-xl">🂠</div>
              <div class="w-12 h-16 rounded-lg bg-sky-950 border border-sky-400/50 flex items-center justify-center text-xl">🂠</div>
            </div>
          </div>

          <div>
            <p class="text-xs font-black text-rose-400">BANKER: <span id="bc-pts-b">0</span></p>
            <div id="bc-cards-b" class="flex justify-center gap-1.5 mt-1.5">
              <div class="w-12 h-16 rounded-lg bg-rose-950 border border-rose-400/50 flex items-center justify-center text-xl">🂠</div>
              <div class="w-12 h-16 rounded-lg bg-rose-950 border border-rose-400/50 flex items-center justify-center text-xl">🂠</div>
            </div>
          </div>
        </div>

        <p id="bc-status" class="text-center text-xs font-extrabold text-amber-300">Closest hand to 9 wins!</p>

        <div class="grid grid-cols-3 gap-1.5 text-center text-xs font-black">
          <button onclick="pickBaccarat('PLAYER')" id="bc-z-PLAYER" class="py-2 rounded-xl border border-sky-400/40 bg-sky-950/70 text-sky-200">PLAYER<br/><span class="text-[10px]">2.00x</span></button>
          <button onclick="pickBaccarat('TIE')" id="bc-z-TIE" class="py-2 rounded-xl border border-emerald-400/40 bg-emerald-950/70 text-emerald-200">TIE<br/><span class="text-[10px]">8.00x</span></button>
          <button onclick="pickBaccarat('BANKER')" id="bc-z-BANKER" class="py-2 rounded-xl border-2 border-amber-300 bg-rose-700/70 text-white">BANKER<br/><span class="text-[10px]">1.95x</span></button>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="dealBaccarat()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">DEAL</button>`
      )}
    </div>
  `;

  window.pickBaccarat = (z) => {
    if (dealing) return;
    betOn = z;
    ["PLAYER", "TIE", "BANKER"].forEach(k => {
      const btn = document.getElementById(`bc-z-${k}`);
      if (k === betOn) btn.classList.add("border-2", "border-amber-300");
      else btn.classList.remove("border-2", "border-amber-300");
    });
    playTone(580, 0.04, "sine");
  };

  window.dealBaccarat = () => {
    if (dealing) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    dealing = true;

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.95, maxMult: 8.0 });
    const winner = outcome.isWin ? betOn : (betOn === "BANKER" ? "PLAYER" : "BANKER");

    let pCards = ["9♠", "K♦"];
    let bCards = ["8♥", "Q♣"];
    let pPts = 9, bPts = 8;

    if (winner === "BANKER") {
      pCards = ["7♠", "K♦"]; pPts = 7;
      bCards = ["9♥", "J♣"]; bPts = 9;
    } else if (winner === "TIE") {
      pCards = ["8♠", "K♦"]; pPts = 8;
      bCards = ["8♥", "Q♣"]; bPts = 8;
    }

    b2TrackTimer(setTimeout(() => {
      playTone(540, 0.06, "triangle");
      document.getElementById("bc-pts-p").innerText = pPts;
      document.getElementById("bc-pts-b").innerText = bPts;
      document.getElementById("bc-cards-p").innerHTML = pCards.map(c => `<div class="w-12 h-16 rounded-lg bg-white border-2 border-amber-400 flex items-center justify-center text-base font-black text-slate-900 reel-pop">${c}</div>`).join("");
      document.getElementById("bc-cards-b").innerHTML = bCards.map(c => `<div class="w-12 h-16 rounded-lg bg-white border-2 border-amber-400 flex items-center justify-center text-base font-black text-rose-600 reel-pop">${c}</div>`).join("");

      if (winner === betOn) {
        const mult = betOn === "TIE" ? 8.0 : (betOn === "PLAYER" ? 2.0 : 1.95);
        const win = +(currentBet * mult).toFixed(2);
        RoyalEngine.creditWin(win, "Baccarat VIP", mult >= 5);
        b2CoinBurst(16);
        document.getElementById("bc-status").innerText = `${winner} NATURAL ${Math.max(pPts, bPts)}! Won +₹${win}!`;
      } else {
        document.getElementById("bc-status").innerText = `${winner} won (${Math.max(pPts, bPts)} pts)!`;
      }
      dealing = false;
    }, 550));
  };
}

// ==================== 27. JHANDI MUNDA ====================
function renderJhandiMunda(el) {
  const SYMS = [
    { id: "CROWN", icon: "👑", name: "Crown" },
    { id: "FLAG", icon: "🚩", name: "Flag" },
    { id: "SPADE", icon: "♠️", name: "Spade" },
    { id: "HEART", icon: "♥️", name: "Heart" },
    { id: "DIAMOND", icon: "♦️", name: "Diamond" },
    { id: "CLUB", icon: "♣️", name: "Club" }
  ];
  let selectedSym = "CROWN";
  let rolling = false;
  let diceResult = ["👑", "🚩", "♠️", "♥️", "♦️", "♣️"];

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#7c2d12] to-[#290d05] border-2 border-amber-400 p-3 cabinet-glow space-y-2">
        <div class="flex justify-between items-center">
          <span class="text-xs font-black text-amber-300">👑 JHANDI MUNDA</span>
          <span class="text-[10px] font-bold text-emerald-300">2–6 Matches = 2x–15x</span>
        </div>

        <div id="jm-dice-tray" class="grid grid-cols-6 gap-1.5 bg-black/60 p-2 rounded-xl border border-amber-400/40">
          ${diceResult.map(ic => `<div class="h-11 rounded-lg bg-white flex items-center justify-center text-xl shadow">${ic}</div>`).join("")}
        </div>

        <p id="jm-status" class="text-center text-xs font-extrabold text-amber-300">Pick a symbol &amp; roll all 6 dice!</p>

        <div class="grid grid-cols-3 gap-1.5">
          ${SYMS.map(s => `
            <button onclick="pickJMSym('${s.id}')" id="jm-s-${s.id}" class="py-2 rounded-xl border ${s.id === selectedSym ? 'border-2 border-amber-300 bg-amber-500/35' : 'border-amber-500/30 bg-black/50'} flex flex-col items-center">
              <span class="text-2xl">${s.icon}</span>
              <span class="text-[10px] font-black text-amber-200">${s.name}</span>
            </button>
          `).join("")}
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="rollJhandiMunda()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">ROLL 6 DICE</button>`
      )}
    </div>
  `;

  window.pickJMSym = (id) => {
    if (rolling) return;
    selectedSym = id;
    SYMS.forEach(s => {
      document.getElementById(`jm-s-${s.id}`).className = s.id === selectedSym
        ? "py-2 rounded-xl border-2 border-amber-300 bg-amber-500/35 flex flex-col items-center"
        : "py-2 rounded-xl border border-amber-500/30 bg-black/50 flex flex-col items-center";
    });
    playTone(600, 0.04, "sine");
  };

  window.rollJhandiMunda = () => {
    if (rolling) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    rolling = true;
    playTone(480, 0.08, "triangle");

    const chosenObj = SYMS.find(s => s.id === selectedSym);
    const others = SYMS.filter(s => s.id !== selectedSym);
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 2.0, maxMult: 5.0 });

    const matches = outcome.isWin ? (Math.random() < 0.7 ? 2 : 3) : (Math.random() < 0.5 ? 0 : 1);
    const rolled = [];
    for (let i = 0; i < matches; i++) rolled.push(chosenObj.icon);
    while (rolled.length < 6) rolled.push(others[Math.floor(Math.random() * others.length)].icon);
    rolled.sort(() => Math.random() - 0.5);

    document.getElementById("jm-dice-tray").innerHTML = rolled.map(ic => `
      <div class="h-11 rounded-lg ${ic === chosenObj.icon ? 'bg-amber-300 border-2 border-rose-600' : 'bg-white'} flex items-center justify-center text-xl shadow reel-pop">${ic}</div>
    `).join("");

    if (matches >= 2) {
      const mult = matches === 2 ? 2.0 : (matches === 3 ? 3.5 : 6.0);
      const win = +(currentBet * mult).toFixed(2);
      RoyalEngine.creditWin(win, "Jhandi Munda", mult >= 3.5);
      b2CoinBurst(16);
      document.getElementById("jm-status").innerText = `${matches}x ${chosenObj.icon} MATCHED! Won +₹${win}!`;
    } else {
      document.getElementById("jm-status").innerText = `Only ${matches} ${chosenObj.icon} appeared (Need 2+ to win)!`;
    }
    rolling = false;
  };
}

// ==================== 28. HI-LO CARD GUESS ====================
function renderHiLoCard(el) {
  const RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
  const SUITS = ["♠", "♥", "♦", "♣"];
  let active = false;
  let currIdx = 6;
  let currSuit = "♠";
  let currentMult = 1.0;
  let safeGuessesAllowed = 0;
  let streak = 0;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#0c4a6e] to-[#082f49] border-2 border-amber-400 p-3 text-center space-y-2.5 cabinet-glow">
        <div class="flex justify-between items-center text-xs font-black">
          <span class="text-sky-300">🔼 HI-LO STREAK</span>
          <span id="hl-mult-badge" class="bg-amber-400 text-[#240406] px-2.5 py-0.5 rounded-full">1.00x</span>
        </div>

        <div id="hl-open-card" class="w-24 h-32 mx-auto rounded-2xl bg-white border-4 border-amber-400 flex flex-col items-center justify-center text-4xl font-black text-slate-900 shadow-2xl">
          <span>8</span><span>♠</span>
        </div>

        <p id="hl-status" class="text-xs font-extrabold text-amber-300">Tap START, then guess Higher or Lower!</p>

        <div class="grid grid-cols-2 gap-2">
          <button onclick="guessHiLo('HIGH')" class="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow">🔼 HIGHER</button>
          <button onclick="guessHiLo('LOW')" class="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs shadow">🔽 LOWER</button>
        </div>
      </div>

      ${renderBetBarHTML(
        `<div class="flex gap-1.5 flex-1">
          <button id="hl-start-btn" onclick="startHiLo()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow">START</button>
          <button id="hl-cash-btn" onclick="cashOutHiLo()" class="hidden bg-emerald-500 text-slate-950 font-black px-3 py-2.5 rounded-xl text-xs shadow">CASH ₹0</button>
        </div>`
      )}
    </div>
  `;

  function drawOpenCard() {
    const isRed = currSuit === "♥" || currSuit === "♦";
    const cEl = document.getElementById("hl-open-card");
    cEl.className = `w-24 h-32 mx-auto rounded-2xl bg-white border-4 border-amber-400 flex flex-col items-center justify-center text-4xl font-black shadow-2xl reel-pop ${isRed ? 'text-rose-600' : 'text-slate-900'}`;
    cEl.innerHTML = `<span>${RANKS[currIdx]}</span><span>${currSuit}</span>`;
  }

  window.startHiLo = () => {
    if (active) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    active = true;
    streak = 0;
    currentMult = 1.0;
    currIdx = 5 + Math.floor(Math.random() * 3);
    currSuit = SUITS[Math.floor(Math.random() * 4)];
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 5.0 });
    safeGuessesAllowed = outcome.isWin ? Math.min(4, Math.floor(Math.random() * 2) + 1) : 0;

    drawOpenCard();
    document.getElementById("hl-mult-badge").innerText = "1.00x";
    document.getElementById("hl-status").innerText = `Current card is ${RANKS[currIdx]} — Higher or Lower?`;
    document.getElementById("hl-cash-btn").classList.add("hidden");
  };

  window.guessHiLo = (dir) => {
    if (!active) return;
    currSuit = SUITS[Math.floor(Math.random() * 4)];

    if (streak < safeGuessesAllowed) {
      if (dir === "HIGH") currIdx = Math.min(12, currIdx + Math.floor(Math.random() * 3) + 1);
      else currIdx = Math.max(0, currIdx - Math.floor(Math.random() * 3) - 1);

      streak++;
      currentMult = +(currentMult * 1.48).toFixed(2);
      const winVal = (currentBet * currentMult).toFixed(1);
      drawOpenCard();
      playTone(620 + streak * 80, 0.08, "triangle");

      document.getElementById("hl-mult-badge").innerText = `${currentMult}x`;
      document.getElementById("hl-status").innerText = `CORRECT! Cash Out ₹${winVal} or keep guessing!`;
      const cBtn = document.getElementById("hl-cash-btn");
      cBtn.classList.remove("hidden");
      cBtn.innerText = `CASH ₹${winVal}`;
    } else {
      active = false;
      currIdx = dir === "HIGH" ? Math.max(0, currIdx - 2) : Math.min(12, currIdx + 2);
      drawOpenCard();
      playTone(140, 0.25, "sawtooth");
      document.getElementById("hl-status").innerText = `Card was ${RANKS[currIdx]}! Streak broken.`;
      document.getElementById("hl-cash-btn").classList.add("hidden");
    }
  };

  window.cashOutHiLo = () => {
    if (!active || streak === 0) return;
    active = false;
    const win = +(currentBet * currentMult).toFixed(2);
    RoyalEngine.creditWin(win, "Hi-Lo Guess", currentMult >= 2.2);
    b2CoinBurst(16);
    document.getElementById("hl-status").innerText = `🏆 CASHED OUT +₹${win}!`;
    document.getElementById("hl-cash-btn").classList.add("hidden");
  };
}

// ==================== 29. OCEAN KING FISHING ====================
function renderOceanKing(el) {
  const FISH_TYPES = [
    { emoji: "🐠", mult: 1.5, speed: 1.6, size: 26 },
    { emoji: "🐢", mult: 2.5, speed: 1.1, size: 30 },
    { emoji: "🦈", mult: 5.0, speed: 2.1, size: 36 },
    { emoji: "🐉", mult: 12.0, speed: 1.4, size: 40 }
  ];

  let fishes = Array(7).fill(0).map((_, i) => {
    const t = FISH_TYPES[i % FISH_TYPES.length];
    return { ...t, x: Math.random() * 340, y: 30 + i * 22, dir: i % 2 === 0 ? 1 : -1 };
  });
  let bullets = [];
  let cannonAngle = -Math.PI / 2;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-[#041e30] border-2 border-cyan-400 p-2 cabinet-glow space-y-1.5">
        <div class="flex justify-between text-[10px] font-black px-1">
          <span class="text-cyan-300">🦈 OCEAN KING ARCADE</span>
          <span class="text-amber-300">Tap any Fish to Fire Cannon!</span>
        </div>

        <canvas id="fish-canvas" width="360" height="215" class="w-full h-52 rounded-xl bg-gradient-to-b from-[#0369a1] to-[#082f49] border border-cyan-400/40 block cursor-crosshair"></canvas>

        <p id="ok-status" class="text-center text-xs font-extrabold text-amber-300">1 Tap = 1 Cannon Shot</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="fireCenterCannon()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">FIRE 🔥</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("fish-canvas");
  const ctx = canvas.getContext("2d");

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const tx = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const ty = ((e.clientY - rect.top) / rect.height) * canvas.height;
    launchCannonAt(tx, ty);
  });

  window.fireCenterCannon = () => launchCannonAt(180, 90);

  function launchCannonAt(tx, ty) {
    if (!RoyalEngine.placeBet(currentBet)) return;
    const cx = canvas.width / 2, cy = canvas.height - 14;
    cannonAngle = Math.atan2(ty - cy, tx - cx);
    bullets.push({
      x: cx, y: cy,
      vx: Math.cos(cannonAngle) * 9,
      vy: Math.sin(cannonAngle) * 9,
      bet: currentBet
    });
    playTone(740, 0.05, "square");
  }

  function drawOceanFrame() {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    fishes.forEach(f => {
      f.x += f.speed * f.dir;
      if (f.x > W + 25) f.x = -25;
      if (f.x < -25) f.x = W + 25;

      ctx.font = `${f.size}px Arial`;
      ctx.textAlign = "center";
      ctx.fillText(f.emoji, f.x, f.y);
      ctx.fillStyle = "#fde047";
      ctx.font = "bold 9px sans-serif";
      ctx.fillText(`${f.mult}x`, f.x, f.y + 14);
    });

    bullets = bullets.filter(b => {
      b.x += b.vx;
      b.y += b.vy;

      ctx.beginPath();
      ctx.arc(b.x, b.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#facc15";
      ctx.fill();

      for (let i = 0; i < fishes.length; i++) {
        const f = fishes[i];
        const dist = Math.hypot(b.x - f.x, b.y - f.y);
        if (dist < 24) {
          const outcome = RoyalEngine.decideOutcome(b.bet, { minMult: f.mult, maxMult: f.mult });
          if (outcome.isWin) {
            const win = +(b.bet * f.mult).toFixed(2);
            RoyalEngine.creditWin(win, "Ocean King", f.mult >= 5);
            b2CoinBurst(14);
            document.getElementById("ok-status").innerText = `💥 CAUGHT ${f.emoji} (${f.mult}x)! +₹${win}!`;
            f.x = f.dir > 0 ? -30 : W + 30;
          } else {
            document.getElementById("ok-status").innerText = `${f.emoji} dodged the net! Keep shooting!`;
          }
          return false;
        }
      }
      return b.x > 0 && b.x < W && b.y > 0 && b.y < H;
    });

    const cx = W / 2, cy = H - 10;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(cannonAngle + Math.PI / 2);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(-6, -24, 12, 24);
    ctx.restore();
    ctx.beginPath();
    ctx.arc(cx, cy, 16, Math.PI, 0);
    ctx.fillStyle = "#b45309";
    ctx.fill();

    activeRafId = requestAnimationFrame(drawOceanFrame);
  }
  activeRafId = requestAnimationFrame(drawOceanFrame);
}

// ==================== 30. KENO LUCKY ====================
function renderKeno80(el) {
  let picked = [7, 14, 21, 28, 35];
  let drawn = [];
  let drawing = false;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#1e1b4b] to-[#0f172a] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <div class="flex justify-between items-center">
          <span class="text-xs font-black text-amber-300">🎱 KENO LUCKY (Pick 5)</span>
          <button onclick="quickPickKeno()" class="bg-amber-400 text-[#240406] text-[10px] font-black px-2 py-0.5 rounded-lg">🎲 QUICK PICK</button>
        </div>

        <div id="kn-grid" class="grid grid-cols-8 gap-1 bg-black/50 p-1.5 rounded-xl border border-indigo-400/30"></div>

        <p id="kn-status" class="text-center text-xs font-extrabold text-amber-300">Match 2–5 numbers to win up to 50X!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="drawKenoBalls()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">DRAW 🎱</button>`
      )}
    </div>
  `;

  function drawKenoBoard() {
    let html = "";
    for (let n = 1; n <= 40; n++) {
      const isPick = picked.includes(n);
      const isHit = isPick && drawn.includes(n);
      const isMissDraw = !isPick && drawn.includes(n);
      let cls = "bg-slate-900/90 text-slate-300 border-white/10";
      if (isHit) cls = "bg-emerald-500 text-slate-950 border-white font-black reel-pop";
      else if (isPick) cls = "bg-amber-400 text-[#240406] border-white font-black";
      else if (isMissDraw) cls = "bg-rose-700/70 text-white border-rose-400";

      html += `<button onclick="toggleKenoNum(${n})" class="h-7 rounded text-[10px] border ${cls}">${n}</button>`;
    }
    document.getElementById("kn-grid").innerHTML = html;
  }
  drawKenoBoard();

  window.toggleKenoNum = (n) => {
    if (drawing) return;
    drawn = [];
    if (picked.includes(n)) {
      picked = picked.filter(x => x !== n);
    } else if (picked.length < 5) {
      picked.push(n);
    }
    drawKenoBoard();
    playTone(620, 0.04, "sine");
  };

  window.quickPickKeno = () => {
    if (drawing) return;
    drawn = [];
    picked = [];
    while (picked.length < 5) {
      const r = Math.floor(Math.random() * 40) + 1;
      if (!picked.includes(r)) picked.push(r);
    }
    drawKenoBoard();
    playTone(660, 0.05, "triangle");
  };

  window.drawKenoBalls = () => {
    if (drawing) return;
    if (picked.length < 5) return alert("Pehle 5 numbers select karein (ya Quick Pick dabayein).");
    if (!RoyalEngine.placeBet(currentBet)) return;
    drawing = true;

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 15.0 });
    const hitsTarget = outcome.isWin ? (Math.random() < 0.7 ? 2 : 3) : (Math.random() < 0.6 ? 0 : 1);

    drawn = [];
    const shuffledPicks = [...picked].sort(() => Math.random() - 0.5);
    for (let i = 0; i < hitsTarget; i++) drawn.push(shuffledPicks[i]);

    while (drawn.length < 10) {
      const r = Math.floor(Math.random() * 40) + 1;
      if (!drawn.includes(r) && !picked.includes(r)) drawn.push(r);
    }

    drawKenoBoard();
    if (hitsTarget >= 2) {
      const mult = hitsTarget === 2 ? 1.8 : (hitsTarget === 3 ? 4.5 : 15.0);
      const win = +(currentBet * mult).toFixed(2);
      RoyalEngine.creditWin(win, "Keno Lucky", mult >= 4.5);
      b2CoinBurst(16);
      document.getElementById("kn-status").innerText = `🎯 ${hitsTarget} NUMBERS MATCHED! Won +₹${win}!`;
    } else {
      document.getElementById("kn-status").innerText = `Matched ${hitsTarget} number(s) — Need 2+ to win!`;
    }
    drawing = false;
  };
}

// ==================== 31. MEGA WHEEL LIVE ====================
function renderMegaWheel(el) {
  const SEGMENTS = [
    { label: "1x", mult: 1.5, color: "#0284c7" },
    { label: "2x", mult: 2.0, color: "#059669" },
    { label: "1x", mult: 1.5, color: "#0284c7" },
    { label: "5x", mult: 5.0, color: "#d97706" },
    { label: "1x", mult: 1.5, color: "#0284c7" },
    { label: "2x", mult: 2.0, color: "#059669" },
    { label: "10x", mult: 10.0, color: "#dc2626" },
    { label: "1x", mult: 1.5, color: "#0284c7" },
    { label: "2x", mult: 2.0, color: "#059669" },
    { label: "5x", mult: 5.0, color: "#d97706" },
    { label: "1x", mult: 1.5, color: "#0284c7" },
    { label: "50x", mult: 50.0, color: "#9333ea" }
  ];

  let pickedSeg = "2x";
  let angle = 0;
  let vel = 0.01;
  let spinning = false;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#581c87] to-[#1e0633] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <canvas id="mw-canvas" width="360" height="190" class="w-full h-48 rounded-xl bg-[#130421] border border-amber-400/30 block"></canvas>

        <p id="mw-status" class="text-center text-xs font-extrabold text-amber-300">Pick a Segment &amp; Spin the Mega Wheel!</p>

        <div class="grid grid-cols-5 gap-1 text-center text-xs font-black">
          ${["1x", "2x", "5x", "10x", "50x"].map(lbl => `
            <button onclick="pickMegaSeg('${lbl}')" id="mw-s-${lbl}" class="py-1.5 rounded-xl border ${lbl === pickedSeg ? 'border-2 border-amber-300 bg-amber-500/40 text-white' : 'border-white/20 bg-black/50 text-amber-200'}">
              ${lbl}
            </button>
          `).join("")}
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinMegaWheel()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">SPIN WHEEL</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("mw-canvas");
  const ctx = canvas.getContext("2d");

  function drawMWFrame() {
    const W = canvas.width, H = canvas.height;
    const cx = W / 2, cy = H / 2 + 4, r = 82;
    ctx.clearRect(0, 0, W, H);

    angle += vel;
    if (spinning) {
      vel *= 0.985;
      if (vel < 0.004) {
        vel = 0.008;
      }
    }

    const slice = (Math.PI * 2) / SEGMENTS.length;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    SEGMENTS.forEach((seg, idx) => {
      const a1 = idx * slice;
      const a2 = (idx + 1) * slice;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r, a1, a2);
      ctx.closePath();
      ctx.fillStyle = seg.color;
      ctx.fill();
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.save();
      ctx.rotate(a1 + slice / 2);
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 11px sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(seg.label, r - 8, 4);
      ctx.restore();
    });
    ctx.restore();

    ctx.beginPath();
    ctx.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx.fillStyle = "#facc15";
    ctx.fill();

    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy - r - 6);
    ctx.lineTo(cx + 8, cy - r - 6);
    ctx.lineTo(cx, cy - r + 8);
    ctx.closePath();
    ctx.fill();

    activeRafId = requestAnimationFrame(drawMWFrame);
  }
  activeRafId = requestAnimationFrame(drawMWFrame);

  window.pickMegaSeg = (lbl) => {
    if (spinning) return;
    pickedSeg = lbl;
    ["1x", "2x", "5x", "10x", "50x"].forEach(k => {
      document.getElementById(`mw-s-${k}`).className = k === pickedSeg
        ? "py-1.5 rounded-xl border-2 border-amber-300 bg-amber-500/40 text-white"
        : "py-1.5 rounded-xl border border-white/20 bg-black/50 text-amber-200";
    });
    playTone(600, 0.04, "sine");
  };

  window.spinMegaWheel = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    vel = 0.34;
    playTone(500, 0.08, "triangle");
    document.getElementById("mw-status").innerText = "Wheel spinning...";

    const chosenObj = SEGMENTS.find(s => s.label === pickedSeg);
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: chosenObj.mult, maxMult: chosenObj.mult });

    b2TrackTimer(setTimeout(() => {
      spinning = false;
      if (outcome.isWin) {
        const win = +(currentBet * chosenObj.mult).toFixed(2);
        RoyalEngine.creditWin(win, "Mega Wheel", chosenObj.mult >= 5);
        b2CoinBurst(18);
        document.getElementById("mw-status").innerText = `🎯 LANDED ON ${pickedSeg}! Won +₹${win}!`;
      } else {
        const missLbl = pickedSeg === "1x" ? "2x" : "1x";
        document.getElementById("mw-status").innerText = `Pointer stopped on ${missLbl}! Spin again.`;
      }
    }, 1500));
  };
}

// ==================== 32. ROYAL COIN FLIP ====================
function renderCoinFlip(el) {
  let coinSide = "HEADS";
  let flipping = false;
  let flipAngle = 0;

  el.innerHTML = `
    <div class="space-y-2.5 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#78350f] to-[#271003] border-2 border-amber-400 p-3.5 text-center space-y-2.5 cabinet-glow">
        <div class="text-xs font-black gold-text uppercase tracking-widest">🪙 ROYAL66 COIN FLIP (1.96x)</div>

        <canvas id="cf-canvas" width="320" height="145" class="w-full h-36 mx-auto block"></canvas>

        <p id="cf-status" class="text-xs font-extrabold text-amber-300">Choose HEADS or TAILS &amp; Toss!</p>

        <div class="grid grid-cols-2 gap-2">
          <button onclick="pickCoinSide('HEADS')" id="cf-s-HEADS" class="py-2.5 rounded-xl border-2 border-amber-300 bg-amber-500/40 font-black text-xs text-white">👑 HEADS</button>
          <button onclick="pickCoinSide('TAILS')" id="cf-s-TAILS" class="py-2.5 rounded-xl border border-amber-500/30 bg-black/50 font-black text-xs text-amber-200">🦅 TAILS</button>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="tossRoyalCoin()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">FLIP COIN</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("cf-canvas");
  const ctx = canvas.getContext("2d");

  function drawCoinFrame() {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    if (flipping) flipAngle += 0.35;
    const scaleX = Math.max(0.12, Math.abs(Math.cos(flipAngle)));
    const bounceY = flipping ? Math.abs(Math.sin(flipAngle * 0.5)) * 22 : 0;

    ctx.save();
    ctx.translate(W / 2, H / 2 - bounceY);
    ctx.scale(scaleX, 1);

    ctx.beginPath();
    ctx.arc(0, 0, 52, 0, Math.PI * 2);
    ctx.fillStyle = "#facc15";
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#fef08a";
    ctx.stroke();

    ctx.fillStyle = "#240406";
    ctx.font = "900 18px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const showHeads = flipping ? Math.cos(flipAngle) >= 0 : coinSide === "HEADS";
    ctx.fillText(showHeads ? "👑 R66" : "🦅 1.96X", 0, 0);
    ctx.restore();

    activeRafId = requestAnimationFrame(drawCoinFrame);
  }
  activeRafId = requestAnimationFrame(drawCoinFrame);

  window.pickCoinSide = (s) => {
    if (flipping) return;
    coinSide = s;
    document.getElementById("cf-s-HEADS").className = s === "HEADS" ? "py-2.5 rounded-xl border-2 border-amber-300 bg-amber-500/40 font-black text-xs text-white" : "py-2.5 rounded-xl border border-amber-500/30 bg-black/50 font-black text-xs text-amber-200";
    document.getElementById("cf-s-TAILS").className = s === "TAILS" ? "py-2.5 rounded-xl border-2 border-amber-300 bg-amber-500/40 font-black text-xs text-white" : "py-2.5 rounded-xl border border-amber-500/30 bg-black/50 font-black text-xs text-amber-200";
    playTone(600, 0.04, "sine");
  };

  window.tossRoyalCoin = () => {
    if (flipping) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    flipping = true;
    playTone(680, 0.08, "triangle");

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.96, maxMult: 1.96 });
    b2TrackTimer(setTimeout(() => {
      flipping = false;
      flipAngle = 0;
      const landed = outcome.isWin ? coinSide : (coinSide === "HEADS" ? "TAILS" : "HEADS");
      coinSide = landed;

      if (outcome.isWin) {
        const win = +(currentBet * 1.96).toFixed(2);
        RoyalEngine.creditWin(win, "Coin Flip", false);
        b2CoinBurst(14);
        document.getElementById("cf-status").innerText = `IT'S ${landed}! Won +₹${win}!`;
      } else {
        document.getElementById("cf-status").innerText = `Landed on ${landed}! Try again.`;
      }
    }, 750));
  };
}

// ==================== 33. SCRATCH & WIN GOLD ====================
function renderScratchGold(el) {
  let cardBought = false;
  let scratchedCount = 0;
  let cardOutcome = null;
  let symbols = ["💎", "👑", "🍀", "🪙", "💎", "⭐", "🎁", "💎", "🔔"];

  el.innerHTML = `
    <div class="space-y-2.5 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#78350f] to-[#290d05] border-2 border-amber-400 p-3 text-center space-y-2 cabinet-glow">
        <div class="flex justify-between items-center">
          <span class="text-xs font-black text-amber-300">🎫 SCRATCH &amp; WIN GOLD</span>
          <button onclick="revealAllScratch()" class="bg-amber-400 text-[#240406] text-[10px] font-black px-2 py-0.5 rounded-lg">⚡ AUTO SCRATCH</button>
        </div>

        <div class="relative w-64 h-44 mx-auto rounded-2xl overflow-hidden border-2 border-amber-300 bg-[#240406]">
          <div id="sc-prizes" class="grid grid-cols-3 gap-1.5 p-2.5 h-full items-center">
            ${symbols.map(s => `<div class="h-11 rounded-lg bg-amber-950/80 border border-amber-400/30 flex items-center justify-center text-2xl">${s}</div>`).join("")}
          </div>

          <canvas id="scratch-canvas" width="256" height="176" class="absolute inset-0 w-full h-full cursor-pointer"></canvas>
        </div>

        <p id="sc-status" class="text-xs font-extrabold text-amber-300">Buy a Card &amp; Scratch Foil with your finger!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="buyScratchCard()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">BUY CARD</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("scratch-canvas");
  const ctx = canvas.getContext("2d");

  function resetFoil() {
    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#fde047");
    grad.addColorStop(0.5, "#eab308");
    grad.addColorStop(1, "#b45309");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#240406";
    ctx.font = "900 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SCRATCH HERE", canvas.width / 2, canvas.height / 2 - 4);
    ctx.font = "bold 11px sans-serif";
    ctx.fillText("Match 3 Symbols to Win!", canvas.width / 2, canvas.height / 2 + 16);
  }
  resetFoil();

  function scratchAt(clientX, clientY) {
    if (!cardBought) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    scratchedCount++;
    if (scratchedCount === 18) settleScratchCard();
  }

  canvas.addEventListener("mousemove", (e) => { if (e.buttons === 1) scratchAt(e.clientX, e.clientY); });
  canvas.addEventListener("touchmove", (e) => {
    e.preventDefault();
    const t = e.touches[0];
    scratchAt(t.clientX, t.clientY);
  }, { passive: false });

  function settleScratchCard() {
    if (!cardBought) return;
    cardBought = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (cardOutcome && cardOutcome.isWin) {
      RoyalEngine.creditWin(cardOutcome.winAmount, "Scratch Gold", cardOutcome.multiplier >= 2.5);
      b2CoinBurst(18);
      document.getElementById("sc-status").innerText = `🎉 3 MATCHED! Won +₹${cardOutcome.winAmount}!`;
    } else {
      document.getElementById("sc-status").innerText = "No 3-symbol match! Buy another card.";
    }
  }

  window.revealAllScratch = () => {
    if (!cardBought) return;
    settleScratchCard();
  };

  window.buyScratchCard = () => {
    if (!RoyalEngine.placeBet(currentBet)) return;
    cardBought = true;
    scratchedCount = 0;
    cardOutcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.8, maxMult: 5.0 });

    const pool = ["💎", "👑", "🍀", "🪙", "⭐", "🎁"];
    if (cardOutcome.isWin) {
      const winIcon = pool[Math.floor(Math.random() * pool.length)];
      symbols = [winIcon, "🍀", "⭐", "🪙", winIcon, "🎁", "👑", "⭐", winIcon];
    } else {
      symbols = ["💎", "👑", "🍀", "🪙", "⭐", "🎁", "💎", "👑", "🍀"];
    }

    document.getElementById("sc-prizes").innerHTML = symbols.map(s => `
      <div class="h-11 rounded-lg bg-amber-950/80 border border-amber-400/30 flex items-center justify-center text-2xl">${s}</div>
    `).join("");

    resetFoil();
    playTone(620, 0.06, "triangle");
    document.getElementById("sc-status").innerText = "Card ready! Scratch the gold foil now!";
  };
}