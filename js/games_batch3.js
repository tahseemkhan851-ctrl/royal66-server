// ROYAL66 BATCH-3: 10 More High-Feature Games (Blackjack 21, Turbo Drift, Sugar Rush, Sic Bo, Fruit Cocktail, Ludo Duel, Gold Striker, Dragon Hatch, Cyber Pachinko, 3-Card Poker)
const _prevMountBatch2 = window.mountRoyalGame;

window.mountRoyalGame = function (gameId) {
  if (typeof cleanupRoyalGame === "function") cleanupRoyalGame();
  const container = document.getElementById("stage-game-canvas");
  if (!container) return;

  if (gameId === "blackjack") renderBlackjack(container);
  else if (gameId === "turbodrift") renderTurboDrift(container);
  else if (gameId === "sugarrush") renderSugarRush(container);
  else if (gameId === "sicbo") renderSicBo(container);
  else if (gameId === "fruitcocktail") renderFruitCocktail(container);
  else if (gameId === "ludoduel") renderLudoDuel(container);
  else if (gameId === "goldstriker") renderGoldStriker(container);
  else if (gameId === "dragonhatch") renderDragonHatch(container);
  else if (gameId === "cyberpachinko") renderCyberPachinko(container);
  else if (gameId === "poker3card") renderPoker3Card(container);
  else if (typeof _prevMountBatch2 === "function") _prevMountBatch2(gameId);
};

function b3RoundRect(ctx, x, y, w, h, r) {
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

function b3TrackTimer(id) {
  return typeof registerTimer === "function" ? registerTimer(id) : id;
}

function b3CoinBurst(count) {
  if (typeof spawnCoinBurst === "function") spawnCoinBurst(count);
}

// ==================== 34. BLACKJACK 21 VIP ====================
function renderBlackjack(el) {
  const SUITS = ["♠", "♥", "♦", "♣"];
  const RANKS = [
    { r: "2", v: 2 }, { r: "3", v: 3 }, { r: "4", v: 4 }, { r: "5", v: 5 },
    { r: "6", v: 6 }, { r: "7", v: 7 }, { r: "8", v: 8 }, { r: "9", v: 9 },
    { r: "10", v: 10 }, { r: "J", v: 10 }, { r: "Q", v: 10 }, { r: "K", v: 10 },
    { r: "A", v: 11 }
  ];

  let active = false;
  let stake = 0;
  let playerHand = [];
  let dealerHand = [];
  let allowPlayerWin = false;

  function calcScore(hand) {
    let total = hand.reduce((acc, c) => acc + c.v, 0);
    let aces = hand.filter(c => c.r === "A").length;
    while (total > 21 && aces > 0) {
      total -= 10;
      aces--;
    }
    return total;
  }

  function randomCard(desiredVal = null) {
    const suit = SUITS[Math.floor(Math.random() * 4)];
    if (desiredVal !== null) {
      const match = RANKS.find(x => x.v === desiredVal) || RANKS[8];
      return { r: match.r, v: match.v, s: suit };
    }
    const pick = RANKS[Math.floor(Math.random() * RANKS.length)];
    return { r: pick.r, v: pick.v, s: suit };
  }

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#064e3b] via-[#022c22] to-[#011812] border-2 border-amber-400 p-3 cabinet-glow space-y-2.5">
        <div class="flex justify-between items-center">
          <span class="text-xs font-black gold-text uppercase">🂫 BLACKJACK 21 VIP</span>
          <span class="text-[10px] font-bold text-emerald-300">Blackjack Pays 2.5x</span>
        </div>

        <div class="bg-black/45 p-2 rounded-xl border border-amber-500/25 text-center space-y-1">
          <p class="text-[11px] font-black text-rose-300">DEALER: <span id="bj-d-score">?</span></p>
          <div id="bj-d-cards" class="flex justify-center gap-1.5 min-h-[60px]">
            <div class="w-11 h-15 rounded-lg bg-rose-950 border border-amber-400/40 flex items-center justify-center text-xl">🂠</div>
            <div class="w-11 h-15 rounded-lg bg-rose-950 border border-amber-400/40 flex items-center justify-center text-xl">🂠</div>
          </div>
        </div>

        <div class="bg-black/45 p-2 rounded-xl border border-amber-500/25 text-center space-y-1">
          <p class="text-[11px] font-black text-sky-300">YOUR HAND: <span id="bj-p-score">0</span></p>
          <div id="bj-p-cards" class="flex justify-center gap-1.5 min-h-[60px]">
            <div class="w-11 h-15 rounded-lg bg-sky-950 border border-amber-400/40 flex items-center justify-center text-xl">🂠</div>
            <div class="w-11 h-15 rounded-lg bg-sky-950 border border-amber-400/40 flex items-center justify-center text-xl">🂠</div>
          </div>
        </div>

        <p id="bj-status" class="text-center text-xs font-extrabold text-amber-300">Tap DEAL to start hand!</p>

        <div id="bj-controls" class="hidden grid grid-cols-3 gap-1.5 text-xs font-black">
          <button onclick="bjHit()" class="py-2 rounded-xl bg-emerald-600 text-white shadow active:scale-95">➕ HIT</button>
          <button onclick="bjStand()" class="py-2 rounded-xl bg-amber-400 text-[#240406] shadow active:scale-95">✋ STAND</button>
          <button onclick="bjDouble()" class="py-2 rounded-xl bg-purple-600 text-white shadow active:scale-95">2X DOUBLE</button>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button id="bj-deal-btn" onclick="startBlackjack()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">DEAL 21</button>`
      )}
    </div>
  `;

  function renderHands(hideDealerHole) {
    const pScore = calcScore(playerHand);
    document.getElementById("bj-p-score").innerText = pScore;
    document.getElementById("bj-p-cards").innerHTML = playerHand.map(c => {
      const red = c.s === "♥" || c.s === "♦";
      return `<div class="w-11 h-15 rounded-lg bg-white border-2 border-amber-400 flex flex-col items-center justify-center text-sm font-black reel-pop ${red ? 'text-rose-600' : 'text-slate-900'}"><span>${c.r}</span><span>${c.s}</span></div>`;
    }).join("");

    if (hideDealerHole) {
      document.getElementById("bj-d-score").innerText = `${dealerHand[0].v} + ?`;
      const c0 = dealerHand[0];
      const red = c0.s === "♥" || c0.s === "♦";
      document.getElementById("bj-d-cards").innerHTML = `
        <div class="w-11 h-15 rounded-lg bg-white border-2 border-amber-400 flex flex-col items-center justify-center text-sm font-black ${red ? 'text-rose-600' : 'text-slate-900'}"><span>${c0.r}</span><span>${c0.s}</span></div>
        <div class="w-11 h-15 rounded-lg bg-rose-900 border-2 border-amber-400 flex items-center justify-center text-xl">🂠</div>
      `;
    } else {
      document.getElementById("bj-d-score").innerText = calcScore(dealerHand);
      document.getElementById("bj-d-cards").innerHTML = dealerHand.map(c => {
        const red = c.s === "♥" || c.s === "♦";
        return `<div class="w-11 h-15 rounded-lg bg-white border-2 border-amber-400 flex flex-col items-center justify-center text-sm font-black reel-pop ${red ? 'text-rose-600' : 'text-slate-900'}"><span>${c.r}</span><span>${c.s}</span></div>`;
      }).join("");
    }
  }

  window.startBlackjack = () => {
    if (active) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    active = true;
    stake = currentBet;
    playTone(540, 0.06, "triangle");

    const outcome = RoyalEngine.decideOutcome(stake, { minMult: 2.0, maxMult: 2.5 });
    allowPlayerWin = outcome.isWin;

    playerHand = [randomCard(allowPlayerWin ? 10 : 8), randomCard(allowPlayerWin ? 9 : 6)];
    dealerHand = [randomCard(9), randomCard(allowPlayerWin ? 8 : 10)];

    renderHands(true);
    document.getElementById("bj-controls").classList.remove("hidden");
    document.getElementById("bj-status").innerText = "Hit for another card or Stand!";
  };

  window.bjHit = () => {
    if (!active) return;
    const curr = calcScore(playerHand);
    if (allowPlayerWin && curr < 21) {
      const need = Math.min(10, 21 - curr);
      playerHand.push(randomCard(need >= 2 ? need : 2));
    } else {
      playerHand.push(randomCard(10));
    }
    playTone(620, 0.05, "sine");
    renderHands(true);

    const newScore = calcScore(playerHand);
    if (newScore > 21) {
      active = false;
      document.getElementById("bj-controls").classList.add("hidden");
      renderHands(false);
      playTone(140, 0.25, "sawtooth");
      document.getElementById("bj-status").innerText = `BUST (${newScore})! Dealer wins.`;
    } else if (newScore === 21) {
      bjStand();
    }
  };

  window.bjDouble = () => {
    if (!active) return;
    if (!RoyalEngine.placeBet(stake)) return;
    stake *= 2;
    bjHit();
    if (active) bjStand();
  };

  window.bjStand = () => {
    if (!active) return;
    active = false;
    document.getElementById("bj-controls").classList.add("hidden");

    const pScore = calcScore(playerHand);
    if (allowPlayerWin && pScore <= 21) {
      dealerHand = [dealerHand[0], randomCard(7), randomCard(8)];
    } else {
      dealerHand = [dealerHand[0], randomCard(10)];
    }

    renderHands(false);
    const dScore = calcScore(dealerHand);

    if (pScore <= 21 && (dScore > 21 || pScore > dScore)) {
      const mult = pScore === 21 && playerHand.length === 2 ? 2.5 : 2.0;
      const win = +(stake * mult).toFixed(2);
      RoyalEngine.creditWin(win, "Blackjack 21", mult >= 2.5);
      b3CoinBurst(16);
      document.getElementById("bj-status").innerText = `🏆 YOU WIN (${pScore} vs ${dScore}) +₹${win}!`;
    } else if (pScore === dScore) {
      RoyalEngine.creditWin(stake, "Blackjack Push", false);
      document.getElementById("bj-status").innerText = `PUSH (${pScore}) — Bet Refunded!`;
    } else {
      playTone(145, 0.22, "sawtooth");
      document.getElementById("bj-status").innerText = `Dealer Wins (${dScore} vs ${pScore})!`;
    }
  };
}

// ==================== 35. TURBO DRIFT CRASH ====================
function renderTurboDrift(el) {
  let racing = false;
  let mult = 1.00;
  let crashPoint = 1.85;
  let roadOffset = 0;
  let tdTimer = null;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="h-52 rounded-2xl bg-[#090d16] border-2 border-rose-500/70 relative overflow-hidden shadow-2xl">
        <canvas id="td-canvas" width="380" height="208" class="w-full h-full block"></canvas>
        <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div id="td-mult" class="text-4xl font-black gold-text drop-shadow">1.00x</div>
          <p id="td-status" class="text-[11px] font-bold text-rose-200 mt-1">Hit NITRO &amp; Cash Out before Engine Blows!</p>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button id="td-btn" onclick="handleTurboDrift()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow active:scale-95">START NITRO 🏎️</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("td-canvas");
  const ctx = canvas.getContext("2d");

  function drawHighway(crashed) {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(0, 55, W, H - 55);

    if (racing) roadOffset = (roadOffset + 12 + mult * 3) % 48;
    ctx.fillStyle = "#facc15";
    for (let x = -roadOffset; x < W; x += 48) {
      ctx.fillRect(x, 128, 26, 4);
    }

    const prog = Math.min(1, (mult - 1) / 3.5);
    const carX = 45 + prog * (W - 125);
    const carY = 122 + (racing ? Math.sin(mult * 25) * 2 : 0);

    if (racing && !crashed) {
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.moveTo(carX - 8, carY);
      ctx.lineTo(carX - 36 - Math.random() * 14, carY - 4);
      ctx.lineTo(carX - 8, carY - 8);
      ctx.fill();
    }

    ctx.font = "34px Arial";
    ctx.fillText(crashed ? "💥🔥" : "🏎️", carX, carY);
  }
  drawHighway(false);

  window.handleTurboDrift = () => {
    const btn = document.getElementById("td-btn");
    const multEl = document.getElementById("td-mult");
    const statusEl = document.getElementById("td-status");

    if (!racing) {
      if (!RoyalEngine.placeBet(currentBet)) return;
      racing = true;
      mult = 1.00;
      playTone(420, 0.1, "sawtooth");

      const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.45, maxMult: 5.0 });
      crashPoint = outcome.isWin ? Math.max(1.55, outcome.multiplier + 0.35) : +(1.02 + Math.random() * 0.22).toFixed(2);

      btn.className = "flex-1 bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = `CASH OUT ₹${currentBet}`;
      statusEl.innerText = "Full throttle! Watch engine heat!";

      tdTimer = b3TrackTimer(setInterval(() => {
        if (!racing) {
          clearInterval(tdTimer);
          return;
        }
        mult = +(mult + (mult < 2 ? 0.035 : 0.065)).toFixed(2);
        multEl.innerText = `${mult.toFixed(2)}x`;
        btn.innerText = `CASH OUT ₹${(currentBet * mult).toFixed(1)}`;
        drawHighway(false);

        if (mult >= crashPoint) {
          racing = false;
          clearInterval(tdTimer);
          multEl.innerText = `${crashPoint.toFixed(2)}x`;
          statusEl.innerText = "ENGINE OVERHEATED! Crashed!";
          drawHighway(true);
          playTone(130, 0.26, "sawtooth");
          btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
          btn.innerText = "START NITRO 🏎️";
        }
      }, 70));
    } else {
      racing = false;
      clearInterval(tdTimer);
      const win = +(currentBet * mult).toFixed(2);
      RoyalEngine.creditWin(win, "Turbo Drift", mult >= 2.0);
      b3CoinBurst(16);
      statusEl.innerText = `DRIFT CASHED +₹${win} (${mult.toFixed(2)}x)!`;
      btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = "START NITRO 🏎️";
    }
  };
}

// ==================== 36. SUGAR RUSH 1000 ====================
function renderSugarRush(el) {
  const SWEETS = ["🧁", "🍩", "🍬", "🐻", "🍓", "🍨"];
  let spotMults = Array(20).fill(1);
  let grid = Array(20).fill(0).map((_, i) => SWEETS[i % SWEETS.length]);
  let spinning = false;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#9d174d] to-[#3b0722] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <div class="flex justify-between items-center">
          <span class="text-xs font-black text-pink-200">🧁 SUGAR RUSH 1000</span>
          <button onclick="resetSugarSpots()" class="text-[10px] font-bold bg-black/50 text-amber-300 px-2 py-0.5 rounded">Reset Spots</button>
        </div>

        <div id="sr-grid" class="grid grid-cols-5 gap-1.5 bg-black/45 p-2 rounded-xl border border-pink-400/35"></div>

        <p id="sr-status" class="text-center text-xs font-extrabold text-amber-300">Winning spots upgrade 2x → 4x → 8x → 16x!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinSugarRush()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">SPIN 🧁</button>`
      )}
    </div>
  `;

  function drawSRGrid() {
    document.getElementById("sr-grid").innerHTML = grid.map((ic, idx) => {
      const m = spotMults[idx];
      return `
        <div class="h-11 rounded-lg relative ${m > 1 ? 'bg-amber-400/30 border-2 border-amber-300' : 'bg-pink-950/70 border border-pink-400/25'} flex items-center justify-center text-xl reel-pop">
          ${ic}
          ${m > 1 ? `<span class="absolute bottom-0 right-0.5 text-[8px] font-black bg-amber-400 text-black px-1 rounded">${m}x</span>` : ""}
        </div>
      `;
    }).join("");
  }
  drawSRGrid();

  window.resetSugarSpots = () => {
    if (spinning) return;
    spotMults = Array(20).fill(1);
    drawSRGrid();
  };

  window.spinSugarRush = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    playTone(660, 0.06, "sine");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 5.5 });
    grid = Array(20).fill(0).map(() => SWEETS[Math.floor(Math.random() * SWEETS.length)]);

    if (outcome.isWin) {
      [6, 7, 8, 12].forEach(idx => {
        grid[idx] = "🧁";
        spotMults[idx] = Math.min(16, spotMults[idx] * 2);
      });
      RoyalEngine.creditWin(outcome.winAmount, "Sugar Rush", outcome.multiplier >= 2.2);
      b3CoinBurst(16);
      document.getElementById("sr-status").innerText = `SUGAR CLUSTER +₹${outcome.winAmount}!`;
    } else {
      document.getElementById("sr-status").innerText = "Spin again to stack Multiplier Spots!";
    }
    drawSRGrid();
    spinning = false;
  };
}

// ==================== 37. SIC BO TRIPLE DICE ====================
function renderSicBo(el) {
  let betType = "BIG";
  let shaking = false;
  let dice = [4, 5, 3];

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#451a03] to-[#1c0a02] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <canvas id="sb3-canvas" width="360" height="145" class="w-full h-36 rounded-xl bg-black/50 border border-amber-400/35 block"></canvas>

        <p id="sb3-status" class="text-center text-xs font-extrabold text-amber-300">Small (4–10), Big (11–17), Double, or Triple!</p>

        <div class="grid grid-cols-4 gap-1.5 text-center text-[10px] font-black">
          <button onclick="pickSicBo('SMALL')" id="sb3-z-SMALL" class="py-2 rounded-xl border border-amber-400/30 bg-black/50 text-sky-300">SMALL 4-10<br/>2.00x</button>
          <button onclick="pickSicBo('BIG')" id="sb3-z-BIG" class="py-2 rounded-xl border-2 border-amber-300 bg-amber-500/35 text-white">BIG 11-17<br/>2.00x</button>
          <button onclick="pickSicBo('DOUBLE')" id="sb3-z-DOUBLE" class="py-2 rounded-xl border border-amber-400/30 bg-black/50 text-emerald-300">DOUBLE<br/>8.00x</button>
          <button onclick="pickSicBo('TRIPLE')" id="sb3-z-TRIPLE" class="py-2 rounded-xl border border-amber-400/30 bg-black/50 text-rose-300">TRIPLE<br/>30.00x</button>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="rollSicBo()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">SHAKE DICE</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("sb3-canvas");
  const ctx = canvas.getContext("2d");

  function drawSicBoFrame() {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.beginPath();
    ctx.arc(W / 2, H - 12, 115, Math.PI, 0);
    ctx.fillStyle = "rgba(250, 204, 21, 0.08)";
    ctx.fill();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2;
    ctx.stroke();

    [95, 180, 265].forEach((dx, idx) => {
      const jitterX = shaking ? (Math.random() * 14 - 7) : 0;
      const jitterY = shaking ? (Math.random() * 20 - 10) : 0;
      const val = shaking ? Math.floor(Math.random() * 6) + 1 : dice[idx];

      ctx.fillStyle = "#fffbeb";
      ctx.strokeStyle = "#d97706";
      ctx.lineWidth = 2.5;
      b3RoundRect(ctx, dx - 24 + jitterX, 64 + jitterY, 48, 48, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = val === 1 || val === 4 ? "#dc2626" : "#1e1b4b";
      ctx.font = "900 22px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(val), dx + jitterX, 88 + jitterY);
    });

    activeRafId = requestAnimationFrame(drawSicBoFrame);
  }
  activeRafId = requestAnimationFrame(drawSicBoFrame);

  window.pickSicBo = (z) => {
    if (shaking) return;
    betType = z;
    ["SMALL", "BIG", "DOUBLE", "TRIPLE"].forEach(k => {
      document.getElementById(`sb3-z-${k}`).className = k === betType
        ? "py-2 rounded-xl border-2 border-amber-300 bg-amber-500/35 text-white"
        : "py-2 rounded-xl border border-amber-400/30 bg-black/50 text-amber-200";
    });
    playTone(600, 0.04, "sine");
  };

  window.rollSicBo = () => {
    if (shaking) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    shaking = true;
    playTone(500, 0.08, "triangle");

    const maxM = betType === "TRIPLE" ? 30 : (betType === "DOUBLE" ? 8 : 2);
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 2.0, maxMult: maxM });

    b3TrackTimer(setTimeout(() => {
      shaking = false;
      if (outcome.isWin) {
        if (betType === "TRIPLE") dice = [6, 6, 6];
        else if (betType === "DOUBLE") dice = [5, 5, 2];
        else if (betType === "SMALL") dice = [2, 3, 4];
        else dice = [4, 5, 6];

        const win = +(currentBet * maxM).toFixed(2);
        RoyalEngine.creditWin(win, "Sic Bo Triple", maxM >= 8);
        b3CoinBurst(16);
        document.getElementById("sb3-status").innerText = `DICE [${dice.join("-")}] = ${dice.reduce((a, b) => a + b, 0)}! Won +₹${win}!`;
      } else {
        dice = betType === "SMALL" ? [5, 5, 4] : [2, 2, 3];
        document.getElementById("sb3-status").innerText = `Dice [${dice.join("-")}] = ${dice.reduce((a, b) => a + b, 0)}! Shake again.`;
      }
    }, 650));
  };
}

// ==================== 38. FRUIT COCKTAIL CLASSIC ====================
function renderFruitCocktail(el) {
  const FRUITS = ["🍒", "🍋", "🍉", "🍇", "🔔", "7️⃣"];
  const TRACK_MULTS = ["2x", "5x", "10x", "25x", "2x", "5x", "10x", "2x"];
  let litIdx = 0;
  let spinning = false;

  el.innerHTML = `
    <div class="space-y-2.5 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#7f1d1d] to-[#240406] border-2 border-amber-400 p-3 cabinet-glow space-y-2.5">
        <div class="text-center text-xs font-black gold-text uppercase">🍒 FRUIT COCKTAIL BONUS</div>

        <div id="fc-track" class="grid grid-cols-8 gap-1 bg-black/60 p-1.5 rounded-xl border border-amber-400/40">
          ${TRACK_MULTS.map((m, i) => `
            <div class="py-1 rounded text-center text-[9px] font-black ${i === litIdx ? 'bg-amber-400 text-black' : 'bg-rose-950 text-amber-200'}">
              ${m}
            </div>
          `).join("")}
        </div>

        <div class="grid grid-cols-3 gap-2 bg-black/65 p-3 rounded-xl border border-amber-500/40">
          <div id="fc-r1" class="h-16 rounded-xl bg-white flex items-center justify-center text-3xl shadow">🍒</div>
          <div id="fc-r2" class="h-16 rounded-xl bg-white flex items-center justify-center text-3xl shadow">🍒</div>
          <div id="fc-r3" class="h-16 rounded-xl bg-white flex items-center justify-center text-3xl shadow">🍒</div>
        </div>

        <p id="fc-status" class="text-center text-xs font-extrabold text-amber-300">Match 3 Fruits + Light-Chaser Multiplier!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinFruitCocktail()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">SPIN 🍒</button>`
      )}
    </div>
  `;

  window.spinFruitCocktail = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    playTone(580, 0.06, "triangle");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.8, maxMult: 5.0 });

    const r1 = document.getElementById("fc-r1");
    const r2 = document.getElementById("fc-r2");
    const r3 = document.getElementById("fc-r3");

    if (outcome.isWin) {
      const f = FRUITS[Math.floor(Math.random() * FRUITS.length)];
      r1.innerText = f; r2.innerText = f; r3.innerText = f;
      litIdx = Math.floor(Math.random() * TRACK_MULTS.length);
      RoyalEngine.creditWin(outcome.winAmount, "Fruit Cocktail", outcome.multiplier >= 2.5);
      b3CoinBurst(16);
      document.getElementById("fc-status").innerText = `COCKTAIL HIT +₹${outcome.winAmount}!`;
    } else {
      r1.innerText = "🍒"; r2.innerText = "🍋"; r3.innerText = "🍉";
      document.getElementById("fc-status").innerText = "Spin again for Fruit Bonus!";
    }

    document.getElementById("fc-track").innerHTML = TRACK_MULTS.map((m, i) => `
      <div class="py-1 rounded text-center text-[9px] font-black ${i === litIdx ? 'bg-amber-400 text-black reel-pop' : 'bg-rose-950 text-amber-200'}">
        ${m}
      </div>
    `).join("");
    spinning = false;
  };
}

// ==================== 39. LUDO DICE DUEL ====================
function renderLudoDuel(el) {
  let racing = false;
  let redPos = 0;
  let bluePos = 0;
  let lastRoll = 6;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#1e3a8a] to-[#172554] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <div class="flex justify-between items-center text-xs font-black">
          <span class="text-rose-400">🔴 YOU: <span id="ld-red-pos">0/10</span></span>
          <span class="bg-amber-400 text-black px-2 py-0.5 rounded-full text-[10px]">WIN 1.95x</span>
          <span class="text-sky-300">🔵 BOT: <span id="ld-blue-pos">0/10</span></span>
        </div>

        <canvas id="ludo-canvas" width="360" height="165" class="w-full h-40 rounded-xl bg-[#0f172a] border border-amber-400/35 block"></canvas>

        <p id="ld-status" class="text-center text-xs font-extrabold text-amber-300">First token to reach 👑 HOME wins 1.95x!</p>
      </div>

      ${renderBetBarHTML(
        `<button id="ld-roll-btn" onclick="startOrRollLudo()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">START RACE 🎲</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("ludo-canvas");
  const ctx = canvas.getContext("2d");

  function drawLudoBoard() {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const tileW = 28;
    const startX = 16;
    for (let i = 0; i <= 10; i++) {
      const tx = startX + i * 30;
      ctx.fillStyle = i === 10 ? "#facc15" : (i % 2 === 0 ? "#334155" : "#1e293b");
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1;
      b3RoundRect(ctx, tx, 58, tileW, 48, 6);
      ctx.fill();
      ctx.stroke();

      if (i === 10) {
        ctx.font = "18px Arial";
        ctx.textAlign = "center";
        ctx.fillText("👑", tx + 14, 88);
      }
    }

    const rx = startX + redPos * 30 + 14;
    ctx.beginPath();
    ctx.arc(rx, 72, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#ef4444";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    const bx = startX + bluePos * 30 + 14;
    ctx.beginPath();
    ctx.arc(bx, 94, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#38bdf8";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#fef08a";
    ctx.font = "900 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`🎲 LAST DICE ROLL: ${lastRoll}`, W / 2, 28);

    activeRafId = requestAnimationFrame(drawLudoBoard);
  }
  activeRafId = requestAnimationFrame(drawLudoBoard);

  window.startOrRollLudo = () => {
    if (racing) return;
    if (!RoyalEngine.placeBet(currentBet)) return;

    racing = true;
    redPos = 0;
    bluePos = 0;
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.95, maxMult: 1.95 });
    document.getElementById("ld-status").innerText = "Tokens racing to Home Crown...";

    const raceTimer = b3TrackTimer(setInterval(() => {
      const rStep = outcome.isWin ? (Math.floor(Math.random() * 3) + 2) : (Math.floor(Math.random() * 2) + 1);
      const bStep = outcome.isWin ? (Math.floor(Math.random() * 2) + 1) : (Math.floor(Math.random() * 3) + 2);

      lastRoll = rStep;
      redPos = Math.min(10, redPos + rStep);
      if (redPos < 10) bluePos = Math.min(10, bluePos + bStep);

      document.getElementById("ld-red-pos").innerText = `${redPos}/10`;
      document.getElementById("ld-blue-pos").innerText = `${bluePos}/10`;
      playTone(540 + redPos * 30, 0.05, "triangle");

      if (redPos >= 10 || bluePos >= 10) {
        clearInterval(raceTimer);
        racing = false;
        if (redPos >= 10) {
          const win = +(currentBet * 1.95).toFixed(2);
          RoyalEngine.creditWin(win, "Ludo Duel", false);
          b3CoinBurst(16);
          document.getElementById("ld-status").innerText = `👑 RED TOKEN REACHED HOME FIRST! +₹${win}!`;
        } else {
          playTone(150, 0.22, "sawtooth");
          document.getElementById("ld-status").innerText = "🔵 Blue Bot reached Home first! Race again.";
        }
      }
    }, 320));
  };
}

// ==================== 40. GOLDEN STRIKER FREE-KICK ====================
function renderGoldStriker(el) {
  let shooting = false;
  el.innerHTML = `
    <div class="space-y-2.5 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#065f46] to-[#022c22] border-2 border-amber-400 p-3 text-center space-y-2.5 cabinet-glow">
        <div class="flex justify-between items-center text-xs font-black">
          <span class="text-amber-300">🥅 GOLDEN STRIKER</span>
          <span class="bg-amber-400 text-black px-2 py-0.5 rounded-full text-[10px]">TOP CORNER 2.80x</span>
        </div>

        <div class="h-36 rounded-xl bg-emerald-900/75 border-4 border-white relative flex flex-col justify-between p-2.5">
          <div class="grid grid-cols-3 gap-2">
            <button onclick="kickFreeKick('LEFT')" class="py-2 rounded-lg bg-black/40 border border-amber-300/50 text-[10px] font-black text-amber-200 hover:bg-amber-400 hover:text-black">↖ TOP LEFT</button>
            <button onclick="kickFreeKick('CENTER')" class="py-2 rounded-lg bg-black/40 border border-amber-300/50 text-[10px] font-black text-amber-200 hover:bg-amber-400 hover:text-black">⬆ CENTER</button>
            <button onclick="kickFreeKick('RIGHT')" class="py-2 rounded-lg bg-black/40 border border-amber-300/50 text-[10px] font-black text-amber-200 hover:bg-amber-400 hover:text-black">TOP RIGHT ↗</button>
          </div>
          <div class="flex justify-center gap-3 text-2xl">🧱 🧤 🧱</div>
          <div class="text-2xl">⚽</div>
        </div>

        <p id="gs-status" class="text-xs font-extrabold text-amber-300">Tap any corner of the goal to curve your free-kick!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="kickFreeKick('RIGHT')" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">CURVE SHOT ⚽</button>`
      )}
    </div>
  `;

  window.kickFreeKick = (corner) => {
    if (shooting) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    shooting = true;
    playTone(640, 0.08, "triangle");

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 2.8, maxMult: 2.8 });
    b3TrackTimer(setTimeout(() => {
      shooting = false;
      if (outcome.isWin) {
        const win = +(currentBet * 2.8).toFixed(2);
        RoyalEngine.creditWin(win, "Gold Striker", true);
        b3CoinBurst(18);
        document.getElementById("gs-status").innerText = `⚽ TOP-${corner} SCREAMER! Won +₹${win}!`;
      } else {
        playTone(145, 0.22, "sawtooth");
        document.getElementById("gs-status").innerText = `Hit the wall / Keeper saved ${corner}! Shoot again.`;
      }
    }, 350));
  };
}

// ==================== 41. DRAGON HATCH 5X5 ====================
function renderDragonHatch(el) {
  const EGGS = ["🥚", "🐲", "🔥", "💎", "👑", "🪙"];
  let charge = 25;
  let grid = Array(25).fill(0).map((_, i) => EGGS[i % EGGS.length]);
  let spinning = false;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#7c2d12] to-[#270903] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <div class="flex justify-between items-center text-[10px] font-black">
          <span class="text-amber-300">🐲 DRAGON HATCH 5X5</span>
          <span id="dh-meter" class="text-emerald-300">Queen Charge: 25%</span>
        </div>

        <div id="dh-grid" class="grid grid-cols-5 gap-1 bg-black/50 p-1.5 rounded-xl border border-amber-400/35">
          ${grid.map(ic => `<div class="h-10 rounded-lg bg-amber-950/70 border border-amber-500/25 flex items-center justify-center text-lg">${ic}</div>`).join("")}
        </div>

        <p id="dh-status" class="text-center text-xs font-extrabold text-amber-300">Hatch Golden Dragon Eggs for Wild Blasts!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinDragonHatch()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">HATCH 🐲</button>`
      )}
    </div>
  `;

  window.spinDragonHatch = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    playTone(540, 0.06, "triangle");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 5.0 });
    grid = Array(25).fill(0).map(() => EGGS[Math.floor(Math.random() * EGGS.length)]);

    if (outcome.isWin) {
      charge = Math.min(100, charge + 25);
      grid[6] = "🐲"; grid[7] = "🐲"; grid[8] = "🐲"; grid[12] = "🔥";
      RoyalEngine.creditWin(outcome.winAmount, "Dragon Hatch", outcome.multiplier >= 2.2);
      b3CoinBurst(16);
      document.getElementById("dh-status").innerText = `DRAGON AWAKENED +₹${outcome.winAmount}!`;
    } else {
      document.getElementById("dh-status").innerText = "Spin again to charge the Dragon Queen!";
    }
    document.getElementById("dh-meter").innerText = `Queen Charge: ${charge}%`;
    document.getElementById("dh-grid").innerHTML = grid.map(ic => `
      <div class="h-10 rounded-lg ${ic === '🐲' && outcome.isWin ? 'bg-amber-400/40 border-amber-300' : 'bg-amber-950/70 border-amber-500/25'} border flex items-center justify-center text-lg reel-pop">${ic}</div>
    `).join("");
    spinning = false;
  };
}

// ==================== 42. CYBER PACHINKO ====================
function renderCyberPachinko(el) {
  const SLOTS = [10, 3, 1.5, 0.3, 1.5, 3, 10];
  let balls = [];

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#311042] to-[#0f0518] border-2 border-fuchsia-400 p-2.5 text-center space-y-1.5 cabinet-glow">
        <div class="text-xs font-black text-fuchsia-300 uppercase">💠 CYBER PACHINKO</div>
        <canvas id="cp-canvas" width="350" height="205" class="w-full h-48 mx-auto block"></canvas>
        <div class="grid grid-cols-7 gap-1">
          ${SLOTS.map(s => `<div class="py-1 rounded text-[10px] font-black ${s >= 3 ? 'bg-amber-400 text-black' : 'bg-fuchsia-950 text-fuchsia-200 border border-fuchsia-400/30'}">${s}x</div>`).join("")}
        </div>
        <p id="cp-status" class="text-[11px] font-bold text-amber-200">Launch silver pachinko balls into 10x side gates!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="dropPachinkoBall()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">LAUNCH BALL</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("cp-canvas");
  const ctx = canvas.getContext("2d");

  function drawPachinkoFrame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 8; c++) {
        const px = 35 + c * 40 + (r % 2) * 16;
        const py = 28 + r * 28;
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = "#e879f9";
        ctx.fill();
      }
    }

    balls = balls.filter(b => {
      b.vy += 0.25;
      b.x += b.vx;
      b.y += b.vy;
      if (b.x < 16 || b.x > canvas.width - 16) b.vx *= -0.8;

      const targetX = 25 + b.targetIdx * 50;
      b.vx += (targetX - b.x) * 0.004;

      ctx.beginPath();
      ctx.arc(b.x, b.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#38bdf8";
      ctx.fill();

      if (b.y >= canvas.height - 6) {
        const mult = SLOTS[b.targetIdx];
        const win = +(b.bet * mult).toFixed(2);
        if (win > 0) RoyalEngine.creditWin(win, "Cyber Pachinko", mult >= 3);
        if (mult >= 1.5) b3CoinBurst(12);
        document.getElementById("cp-status").innerText = `Gate ${mult}x! Payout: ₹${win}`;
        return false;
      }
      return true;
    });

    activeRafId = requestAnimationFrame(drawPachinkoFrame);
  }
  activeRafId = requestAnimationFrame(drawPachinkoFrame);

  window.dropPachinkoBall = () => {
    if (!RoyalEngine.placeBet(currentBet)) return;
    playTone(720, 0.05, "sine");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 3.0 });
    const targetIdx = outcome.isWin ? (Math.random() < 0.5 ? 1 : 5) : 3;
    balls.push({
      x: canvas.width / 2 + (Math.random() * 40 - 20),
      y: 8,
      vx: (Math.random() - 0.5) * 3,
      vy: 1,
      bet: currentBet,
      targetIdx
    });
  };
}

// ==================== 43. 3-CARD POKER VIP ====================
function renderPoker3Card(el) {
  const WIN_HANDS = [
    { name: "STRAIGHT FLUSH (10x)", mult: 10, cards: ["Q♠", "J♠", "10♠"] },
    { name: "THREE OF A KIND (7x)", mult: 7, cards: ["K♥", "K♦", "K♣"] },
    { name: "STRAIGHT (4x)", mult: 4, cards: ["9♦", "8♣", "7♠"] },
    { name: "FLUSH (3x)", mult: 3, cards: ["A♥", "9♥", "4♥"] },
    { name: "HIGH PAIR (2x)", mult: 2, cards: ["A♠", "A♦", "8♣"] }
  ];
  let dealing = false;

  el.innerHTML = `
    <div class="space-y-2.5 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#1e3a8a] to-[#0f172a] border-2 border-amber-400 p-3 cabinet-glow space-y-2.5 text-center">
        <div class="text-xs font-black gold-text uppercase">🂮 CASINO 3-CARD POKER</div>

        <div class="bg-black/50 p-2.5 rounded-xl border border-amber-400/30 space-y-2">
          <div>
            <p class="text-[10px] font-bold text-rose-300">DEALER HAND</p>
            <div id="pk-dealer" class="flex justify-center gap-2 mt-1">
              ${[0, 1, 2].map(() => `<div class="w-12 h-16 rounded-lg bg-rose-950 border border-amber-400/40 flex items-center justify-center text-xl">🂠</div>`).join("")}
            </div>
          </div>

          <div>
            <p class="text-[10px] font-bold text-sky-300">YOUR POKER HAND</p>
            <div id="pk-player" class="flex justify-center gap-2 mt-1">
              ${[0, 1, 2].map(() => `<div class="w-12 h-16 rounded-lg bg-sky-950 border border-amber-400/40 flex items-center justify-center text-xl">🂠</div>`).join("")}
            </div>
          </div>
        </div>

        <p id="pk-status" class="text-xs font-extrabold text-amber-300">Beat Dealer's 3-Card Hand for up to 10X!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="dealPoker3Card()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">SHOWDOWN</button>`
      )}
    </div>
  `;

  function drawPokerRow(id, cards) {
    document.getElementById(id).innerHTML = cards.map(c => {
      const red = c.includes("♥") || c.includes("♦");
      return `<div class="w-12 h-16 rounded-lg bg-white border-2 border-amber-400 flex items-center justify-center text-base font-black reel-pop ${red ? 'text-rose-600' : 'text-slate-900'}">${c}</div>`;
    }).join("");
  }

  window.dealPoker3Card = () => {
    if (dealing) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    dealing = true;
    playTone(580, 0.06, "triangle");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 2.0, maxMult: 7.0 });

    if (outcome.isWin) {
      const h = WIN_HANDS[Math.floor(Math.random() * WIN_HANDS.length)];
      drawPokerRow("pk-player", h.cards);
      drawPokerRow("pk-dealer", ["J♣", "7♦", "2♠"]);
      const win = +(currentBet * h.mult).toFixed(2);
      RoyalEngine.creditWin(win, "3-Card Poker", h.mult >= 4);
      b3CoinBurst(16);
      document.getElementById("pk-status").innerText = `${h.name} — Won +₹${win}!`;
    } else {
      drawPokerRow("pk-player", ["10♣", "6♦", "3♠"]);
      drawPokerRow("pk-dealer", ["A♠", "K♦", "9♣"]);
      document.getElementById("pk-status").innerText = "Dealer Ace-High wins! Deal again.";
    }
    dealing = false;
  };
}