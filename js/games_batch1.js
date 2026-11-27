// ROYAL66 BATCH-1: 10 High-Feature Games (Cricket X, Spaceman, Limbo, Tower, Penalty, Boxing King, Golden Empire, Roma X, Crazy 777, Sweet Bonanza)
const _baseMountRoyalGame = window.mountRoyalGame;

window.mountRoyalGame = function (gameId) {
  if (typeof cleanupRoyalGame === "function") cleanupRoyalGame();
  const container = document.getElementById("stage-game-canvas");
  if (!container) return;

  if (gameId === "cricketx") renderCricketX(container);
  else if (gameId === "spaceman") renderSpaceman(container);
  else if (gameId === "limborocket") renderLimboRocket(container);
  else if (gameId === "towerlegend") renderTowerLegend(container);
  else if (gameId === "penaltyshootout") renderPenaltyShootout(container);
  else if (gameId === "boxingking") renderBoxingKing(container);
  else if (gameId === "goldenempire") renderGoldenEmpire(container);
  else if (gameId === "romax") renderRomaX(container);
  else if (gameId === "crazy777") renderCrazy777(container);
  else if (gameId === "sweetbonanza") renderSweetBonanza(container);
  else if (typeof _baseMountRoyalGame === "function") _baseMountRoyalGame(gameId);
};

function b1TrackTimer(id) {
  return typeof registerTimer === "function" ? registerTimer(id) : id;
}

function b1CoinBurst(count) {
  if (typeof spawnCoinBurst === "function") spawnCoinBurst(count);
}

// ==================== 14. CRICKET X ====================
function renderCricketX(el) {
  let flying = false;
  let mult = 1.00;
  let crashPoint = 1.80;
  let ballTrail = [];
  let cxTimer = null;
  const history = ["2.40x", "1.18x", "8.65x", "1.92x", "4.10x"];

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div id="cx-hist" class="flex gap-1.5 overflow-x-auto pb-0.5">
        ${history.map(h => `<span class="bg-emerald-950 border border-emerald-400/40 text-emerald-300 text-[10px] font-black px-2 py-0.5 rounded-full">${h}</span>`).join("")}
      </div>

      <div class="h-52 rounded-2xl bg-[#071921] border-2 border-emerald-400/70 relative overflow-hidden shadow-2xl">
        <canvas id="cx-canvas" width="380" height="208" class="w-full h-full block"></canvas>
        <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div id="cx-mult" class="text-4xl font-black gold-text drop-shadow">1.00x</div>
          <p id="cx-status" class="text-[11px] font-bold text-emerald-200 mt-1">Hit a Sixer &amp; Cash Out before Catch!</p>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button id="cx-btn" onclick="handleCricketX()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow active:scale-95">HIT SIXER</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("cx-canvas");
  const ctx = canvas.getContext("2d");

  function drawStadium(crashed) {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#06142e");
    sky.addColorStop(0.75, "#0d3b2e");
    sky.addColorStop(1, "#15803d");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
    ctx.beginPath(); ctx.moveTo(30, 20); ctx.lineTo(150, H); ctx.lineTo(0, H); ctx.fill();
    ctx.beginPath(); ctx.moveTo(W - 30, 20); ctx.lineTo(W, H); ctx.lineTo(W - 150, H); ctx.fill();

    ctx.fillStyle = "#d97706";
    ctx.fillRect(18, H - 24, 95, 10);
    ctx.font = "28px Arial";
    ctx.fillText("🏏", 32, H - 24);

    const prog = Math.min(1, (mult - 1) / 3.4);
    const bx = 55 + prog * (W - 105);
    const by = H - 35 - Math.pow(prog, 0.8) * (H - 75);

    if (flying) {
      ballTrail.push({ x: bx, y: by });
      if (ballTrail.length > 18) ballTrail.shift();
    }

    ballTrail.forEach((pt, i) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, (i / 18) * 6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(250, 204, 21, ${i / 24})`;
      ctx.fill();
    });

    ctx.font = "26px Arial";
    ctx.fillText(crashed ? "🧤💥" : "🏏🔴", bx - 12, by + 8);
  }
  drawStadium(false);

  window.handleCricketX = () => {
    const btn = document.getElementById("cx-btn");
    const multEl = document.getElementById("cx-mult");
    const statusEl = document.getElementById("cx-status");

    if (!flying) {
      if (!RoyalEngine.placeBet(currentBet)) return;
      flying = true;
      mult = 1.00;
      ballTrail = [];
      playTone(580, 0.09, "triangle");

      const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.45, maxMult: 5.0 });
      crashPoint = outcome.isWin ? Math.max(1.55, outcome.multiplier + 0.35) : +(1.02 + Math.random() * 0.22).toFixed(2);

      btn.className = "flex-1 bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = `CASH OUT ₹${currentBet}`;
      statusEl.innerText = "Ball soaring high!";

      cxTimer = b1TrackTimer(setInterval(() => {
        if (!flying) {
          clearInterval(cxTimer);
          return;
        }
        mult = +(mult + (mult < 2 ? 0.03 : 0.06)).toFixed(2);
        multEl.innerText = `${mult.toFixed(2)}x`;
        btn.innerText = `CASH OUT ₹${(currentBet * mult).toFixed(1)}`;
        drawStadium(false);

        if (mult >= crashPoint) {
          flying = false;
          clearInterval(cxTimer);
          multEl.innerText = `${crashPoint.toFixed(2)}x`;
          statusEl.innerText = "CAUGHT OUT! Fielder took it!";
          drawStadium(true);
          playTone(140, 0.25, "sawtooth");
          btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
          btn.innerText = "HIT SIXER";
          history.unshift(`${crashPoint.toFixed(2)}x`);
          document.getElementById("cx-hist").innerHTML = history.slice(0, 6).map(h => `<span class="bg-emerald-950 border border-emerald-400/40 text-emerald-300 text-[10px] font-black px-2 py-0.5 rounded-full">${h}</span>`).join("");
        }
      }, 75));
    } else {
      flying = false;
      clearInterval(cxTimer);
      const win = +(currentBet * mult).toFixed(2);
      RoyalEngine.creditWin(win, "Cricket X", mult >= 2.0);
      b1CoinBurst(16);
      statusEl.innerText = `SIXER CASHED +₹${win} (${mult.toFixed(2)}x)!`;
      btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = "HIT SIXER";
    }
  };
}

// ==================== 15. SPACEMAN JETX ====================
function renderSpaceman(el) {
  let flying = false;
  let mult = 1.00;
  let crashPoint = 1.90;
  let activeStake = 0;
  let halfTaken = false;
  let spTimer = null;
  const stars = Array(28).fill(0).map(() => ({ x: Math.random() * 380, y: Math.random() * 200, s: Math.random() * 2 + 1 }));

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="h-52 rounded-2xl bg-[#090518] border-2 border-purple-400/70 relative overflow-hidden shadow-2xl">
        <canvas id="sp-canvas" width="380" height="208" class="w-full h-full block"></canvas>
        <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div id="sp-mult" class="text-4xl font-black text-amber-300 drop-shadow">1.00x</div>
          <p id="sp-status" class="text-[11px] font-bold text-purple-200 mt-1">Use 50% Cashout to lock half profit!</p>
        </div>
      </div>

      ${renderBetBarHTML(
        `<div class="flex gap-1.5 flex-1">
          <button id="sp-main-btn" onclick="handleSpacemanMain()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow">LAUNCH</button>
          <button id="sp-half-btn" onclick="handleSpacemanHalf()" class="hidden bg-sky-500 text-slate-950 font-black px-2.5 py-2.5 rounded-xl text-[11px] shadow">50% CASH</button>
        </div>`
      )}
    </div>
  `;

  const canvas = document.getElementById("sp-canvas");
  const ctx = canvas.getContext("2d");

  function drawSpace(crashed) {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    stars.forEach(st => {
      if (flying) st.x = (st.x - 1.5 + W) % W;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(st.x, st.y, st.s, st.s);
    });

    ctx.beginPath();
    ctx.arc(W - 55, 45, 22, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(168, 85, 247, 0.35)";
    ctx.fill();

    const prog = Math.min(1, (mult - 1) / 3.5);
    const sx = 45 + prog * (W - 110);
    const sy = H - 35 - Math.pow(prog, 0.85) * (H - 75);

    ctx.strokeStyle = crashed ? "#f43f5e" : "#c084fc";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(30, H - 25);
    ctx.quadraticCurveTo(sx * 0.5, H - 25, sx, sy);
    ctx.stroke();

    ctx.font = "30px Arial";
    ctx.fillText(crashed ? "💥" : "👨‍🚀🚀", sx - 14, sy + 8);
  }
  drawSpace(false);

  window.handleSpacemanHalf = () => {
    if (!flying || halfTaken) return;
    halfTaken = true;
    const halfWin = +((activeStake * 0.5) * mult).toFixed(2);
    activeStake = +(activeStake * 0.5).toFixed(2);
    RoyalEngine.creditWin(halfWin, "Spaceman 50%", false);
    document.getElementById("sp-half-btn").classList.add("hidden");
    document.getElementById("sp-status").innerText = `Locked 50% (+₹${halfWin})! Remaining flying...`;
  };

  window.handleSpacemanMain = () => {
    const btn = document.getElementById("sp-main-btn");
    const halfBtn = document.getElementById("sp-half-btn");
    const multEl = document.getElementById("sp-mult");
    const statusEl = document.getElementById("sp-status");

    if (!flying) {
      if (!RoyalEngine.placeBet(currentBet)) return;
      flying = true;
      mult = 1.00;
      activeStake = currentBet;
      halfTaken = false;

      const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 5.0 });
      crashPoint = outcome.isWin ? Math.max(1.6, outcome.multiplier + 0.35) : +(1.02 + Math.random() * 0.22).toFixed(2);

      btn.className = "flex-1 bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = `CASH ₹${activeStake}`;
      halfBtn.classList.remove("hidden");
      statusEl.innerText = "Spaceman ascending...";

      spTimer = b1TrackTimer(setInterval(() => {
        if (!flying) {
          clearInterval(spTimer);
          return;
        }
        mult = +(mult + (mult < 2 ? 0.03 : 0.06)).toFixed(2);
        multEl.innerText = `${mult.toFixed(2)}x`;
        btn.innerText = `CASH ₹${(activeStake * mult).toFixed(1)}`;
        drawSpace(false);

        if (mult >= crashPoint) {
          flying = false;
          clearInterval(spTimer);
          multEl.innerText = `${crashPoint.toFixed(2)}x`;
          statusEl.innerText = "LOST IN SPACE!";
          drawSpace(true);
          playTone(135, 0.25, "sawtooth");
          btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
          btn.innerText = "LAUNCH";
          halfBtn.classList.add("hidden");
        }
      }, 75));
    } else {
      flying = false;
      clearInterval(spTimer);
      const win = +(activeStake * mult).toFixed(2);
      RoyalEngine.creditWin(win, "Spaceman", mult >= 2.0);
      b1CoinBurst(16);
      statusEl.innerText = `LANDED +₹${win} at ${mult.toFixed(2)}x!`;
      btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = "LAUNCH";
      halfBtn.classList.add("hidden");
    }
  };
}

// ==================== 16. LIMBO ROCKET ====================
function renderLimboRocket(el) {
  let targetMult = 2.0;
  let launching = false;

  el.innerHTML = `
    <div class="space-y-2.5 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#311042] to-[#13041c] border-2 border-amber-400 p-4 text-center space-y-3 cabinet-glow">
        <div class="text-xs font-black text-amber-300 uppercase tracking-widest">🚀 LIMBO ROCKET</div>

        <div class="py-4 bg-black/50 rounded-2xl border border-amber-400/30">
          <div id="lb-result-mult" class="text-5xl font-black gold-text">2.00x</div>
          <p id="lb-status" class="text-xs text-amber-100/80 mt-1">Beat Target Multiplier to Win!</p>
        </div>

        <div class="space-y-1">
          <div class="flex justify-between text-[11px] font-bold text-amber-200 px-1">
            <span>Target Multiplier: <strong id="lb-target-lbl" class="text-amber-400">2.0x</strong></span>
            <span>Win Chance: <strong id="lb-chance-lbl" class="text-emerald-400">48%</strong></span>
          </div>
          <div class="grid grid-cols-6 gap-1">
            ${[1.5, 2.0, 3.0, 5.0, 10.0, 50.0].map(m => `
              <button onclick="setLimboTarget(${m})" id="lb-t-${m}" class="py-1.5 rounded-lg text-[10px] font-black ${m === targetMult ? 'gold-gradient text-[#240406]' : 'bg-black/60 text-amber-200 border border-amber-500/30'}">
                ${m}x
              </button>
            `).join("")}
          </div>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="launchLimboRocket()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">LAUNCH 🚀</button>`
      )}
    </div>
  `;

  window.setLimboTarget = (m) => {
    if (launching) return;
    targetMult = m;
    document.getElementById("lb-target-lbl").innerText = `${m}x`;
    document.getElementById("lb-chance-lbl").innerText = `${Math.max(2, Math.round(96 / m))}%`;
    [1.5, 2.0, 3.0, 5.0, 10.0, 50.0].forEach(x => {
      document.getElementById(`lb-t-${x}`).className = x === m ? "py-1.5 rounded-lg text-[10px] font-black gold-gradient text-[#240406]" : "py-1.5 rounded-lg text-[10px] font-black bg-black/60 text-amber-200 border border-amber-500/30";
    });
    playTone(600, 0.04, "sine");
  };

  window.launchLimboRocket = () => {
    if (launching) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    launching = true;

    const resEl = document.getElementById("lb-result-mult");
    const statusEl = document.getElementById("lb-status");
    resEl.className = "text-5xl font-black gold-text";
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: targetMult, maxMult: targetMult });

    let rollCount = 0;
    const anim = b1TrackTimer(setInterval(() => {
      rollCount++;
      resEl.innerText = `${(1 + Math.random() * (targetMult * 1.4)).toFixed(2)}x`;
      if (rollCount >= 8) {
        clearInterval(anim);
        launching = false;
        if (outcome.isWin) {
          const hitMult = +(targetMult + Math.random() * 1.2).toFixed(2);
          const payout = +(currentBet * targetMult).toFixed(2);
          resEl.innerText = `${hitMult}x`;
          resEl.className = "text-5xl font-black text-emerald-400 reel-pop";
          RoyalEngine.creditWin(payout, "Limbo Rocket", targetMult >= 3);
          b1CoinBurst(16);
          statusEl.innerText = `🚀 CROSSED ${targetMult}x! Won +₹${payout}!`;
        } else {
          const failMult = +(1.00 + Math.random() * Math.max(0.1, targetMult - 1.05)).toFixed(2);
          resEl.innerText = `${failMult}x`;
          resEl.className = "text-5xl font-black text-rose-500 reel-pop";
          playTone(150, 0.2, "sawtooth");
          statusEl.innerText = `Stopped below ${targetMult}x! Try again.`;
        }
      }
    }, 45));
  };
}

// ==================== 17. TOWER LEGEND ====================
function renderTowerLegend(el) {
  const FLOORS = [1.35, 1.85, 2.60, 3.80, 5.80, 9.50, 20.0];
  let active = false;
  let currentFloor = 0;
  let safeFloorsAllowed = 0;
  let board = Array(7).fill(0).map(() => [null, null, null]);

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#451a03] to-[#1c0a02] border-2 border-amber-400 p-2.5 cabinet-glow space-y-1.5">
        <div class="flex justify-between items-center px-1">
          <span class="text-xs font-black text-amber-300">🏰 TOWER LEGEND</span>
          <span id="tw-status" class="text-[10px] font-bold text-amber-100">Climb chests &amp; avoid Skulls!</span>
        </div>

        <div id="tw-floors" class="space-y-1"></div>
      </div>

      ${renderBetBarHTML(
        `<div class="flex gap-1.5 flex-1">
          <button id="tw-start-btn" onclick="startTowerClimb()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow">CLIMB</button>
          <button id="tw-cash-btn" onclick="cashOutTower()" class="hidden bg-emerald-500 text-slate-950 font-black px-3 py-2.5 rounded-xl text-xs shadow">CASH ₹0</button>
        </div>`
      )}
    </div>
  `;

  function drawTower() {
    let html = "";
    for (let f = FLOORS.length - 1; f >= 0; f--) {
      const isCurrent = active && f === currentFloor;
      html += `
        <div class="flex items-center gap-1.5 ${isCurrent ? 'bg-amber-500/25 border border-amber-400 rounded-lg p-0.5' : 'opacity-85'}">
          <span class="w-11 text-[10px] font-black text-amber-300 text-right pr-1">${FLOORS[f]}x</span>
          <div class="flex-1 grid grid-cols-3 gap-1.5">
            ${[0, 1, 2].map(c => {
              const cell = board[f][c];
              return `
                <button onclick="pickTowerChest(${f}, ${c})" class="h-7 rounded-md text-xs font-black flex items-center justify-center ${cell === 'WIN' ? 'bg-emerald-600 text-white' : (cell === 'SKULL' ? 'bg-rose-700 text-white' : 'bg-black/60 border border-amber-500/30 text-amber-300')}">
                  ${cell === 'WIN' ? '👑' : (cell === 'SKULL' ? '💀' : '📦')}
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }
    document.getElementById("tw-floors").innerHTML = html;
  }
  drawTower();

  window.startTowerClimb = () => {
    if (active) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    active = true;
    currentFloor = 0;
    board = Array(7).fill(0).map(() => [null, null, null]);

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.4, maxMult: 6.0 });
    safeFloorsAllowed = outcome.isWin ? Math.min(6, Math.floor(Math.random() * 3) + 2) : 0;

    document.getElementById("tw-status").innerText = "Pick a chest on Floor 1!";
    document.getElementById("tw-cash-btn").classList.add("hidden");
    drawTower();
  };

  window.pickTowerChest = (floor, col) => {
    if (!active || floor !== currentFloor) return;

    if (currentFloor < safeFloorsAllowed) {
      board[floor][col] = "WIN";
      playTone(580 + currentFloor * 80, 0.08, "triangle");
      const m = FLOORS[currentFloor];
      const winVal = (currentBet * m).toFixed(1);

      const cBtn = document.getElementById("tw-cash-btn");
      cBtn.classList.remove("hidden");
      cBtn.innerText = `CASH ₹${winVal}`;
      document.getElementById("tw-status").innerText = `Floor ${currentFloor + 1} Cleared (${m}x)!`;

      currentFloor++;
      drawTower();
      if (currentFloor >= FLOORS.length) cashOutTower();
    } else {
      board[floor][col] = "SKULL";
      active = false;
      playTone(135, 0.28, "sawtooth");
      document.getElementById("tw-status").innerText = "💀 SKULL TRAP! Tower collapsed!";
      document.getElementById("tw-cash-btn").classList.add("hidden");
      drawTower();
    }
  };

  window.cashOutTower = () => {
    if (!active || currentFloor === 0) return;
    active = false;
    const m = FLOORS[currentFloor - 1];
    const win = +(currentBet * m).toFixed(2);
    RoyalEngine.creditWin(win, "Tower Legend", m >= 2.5);
    b1CoinBurst(16);
    document.getElementById("tw-status").innerText = `🏆 CLAIMED +₹${win}!`;
    document.getElementById("tw-cash-btn").classList.add("hidden");
    drawTower();
  };
}

// ==================== 18. PENALTY SHOOTOUT ====================
function renderPenaltyShootout(el) {
  const STREAK_MULTS = [1.9, 3.6, 7.0, 14.0, 30.0];
  let active = false;
  let goalsScored = 0;
  let goalsAllowed = 0;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#065f46] to-[#022c22] border-2 border-amber-400 p-3 text-center space-y-2.5 cabinet-glow">
        <div class="flex justify-between items-center text-[10px] font-black">
          <span class="text-amber-300">⚽ PENALTY SHOOTOUT</span>
          <span id="ps-streak" class="bg-black/50 px-2 py-0.5 rounded text-emerald-300">Streak: 0 / 5</span>
        </div>

        <div class="h-36 rounded-xl bg-emerald-900/70 border-4 border-white relative flex flex-col justify-between p-2">
          <div class="grid grid-cols-3 gap-2 h-full items-center">
            <button onclick="shootPenalty('LEFT')" class="h-full rounded-lg border border-dashed border-white/40 hover:bg-amber-400/30 flex items-center justify-center text-xs font-black text-white">🎯 LEFT</button>
            <div id="ps-keeper" class="text-4xl transition-all duration-300">🧤</div>
            <button onclick="shootPenalty('RIGHT')" class="h-full rounded-lg border border-dashed border-white/40 hover:bg-amber-400/30 flex items-center justify-center text-xs font-black text-white">RIGHT 🎯</button>
          </div>
          <div id="ps-ball" class="text-2xl transition-all duration-300">⚽</div>
        </div>

        <p id="ps-status" class="text-xs font-extrabold text-amber-300">Tap KICK OFF, then aim Left or Right!</p>
      </div>

      ${renderBetBarHTML(
        `<div class="flex gap-1.5 flex-1">
          <button id="ps-start-btn" onclick="startPenaltyRound()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow">KICK OFF</button>
          <button id="ps-cash-btn" onclick="collectPenaltyWin()" class="hidden bg-emerald-500 text-slate-950 font-black px-3 py-2.5 rounded-xl text-xs shadow">CASH ₹0</button>
        </div>`
      )}
    </div>
  `;

  window.startPenaltyRound = () => {
    if (active) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    active = true;
    goalsScored = 0;
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.9, maxMult: 7.0 });
    goalsAllowed = outcome.isWin ? Math.min(4, Math.floor(Math.random() * 2) + 1) : 0;

    document.getElementById("ps-streak").innerText = "Streak: 0 / 5";
    document.getElementById("ps-status").innerText = "Aim LEFT or RIGHT to beat Keeper!";
    document.getElementById("ps-cash-btn").classList.add("hidden");
  };

  window.shootPenalty = (dir) => {
    if (!active) return;
    const keeper = document.getElementById("ps-keeper");
    const ball = document.getElementById("ps-ball");
    ball.style.transform = dir === "LEFT" ? "translate(-65px, -62px)" : "translate(65px, -62px)";

    if (goalsScored < goalsAllowed) {
      keeper.style.transform = dir === "LEFT" ? "translateX(55px)" : "translateX(-55px)";
      playTone(660 + goalsScored * 90, 0.1, "triangle");
      const m = STREAK_MULTS[goalsScored];
      goalsScored++;
      const winVal = (currentBet * m).toFixed(1);

      document.getElementById("ps-streak").innerText = `Streak: ${goalsScored} / 5 (${m}x)`;
      document.getElementById("ps-status").innerText = `GOOOAL! Cash Out ₹${winVal} or Shoot Again!`;
      const cBtn = document.getElementById("ps-cash-btn");
      cBtn.classList.remove("hidden");
      cBtn.innerText = `CASH ₹${winVal}`;

      b1TrackTimer(setTimeout(() => {
        keeper.style.transform = "translateX(0px)";
        ball.style.transform = "translate(0px, 0px)";
      }, 450));
      if (goalsScored >= 5) collectPenaltyWin();
    } else {
      active = false;
      keeper.style.transform = dir === "LEFT" ? "translateX(-55px)" : "translateX(55px)";
      playTone(140, 0.25, "sawtooth");
      document.getElementById("ps-status").innerText = "🧤 SAVED! Keeper blocked the shot!";
      document.getElementById("ps-cash-btn").classList.add("hidden");
      b1TrackTimer(setTimeout(() => {
        keeper.style.transform = "translateX(0px)";
        ball.style.transform = "translate(0px, 0px)";
      }, 600));
    }
  };

  window.collectPenaltyWin = () => {
    if (!active || goalsScored === 0) return;
    active = false;
    const m = STREAK_MULTS[goalsScored - 1];
    const win = +(currentBet * m).toFixed(2);
    RoyalEngine.creditWin(win, "Penalty Shootout", m >= 3.6);
    b1CoinBurst(16);
    document.getElementById("ps-status").innerText = `🏆 GOAL PAYOUT +₹${win}!`;
    document.getElementById("ps-cash-btn").classList.add("hidden");
  };
}

// ==================== 19. BOXING KING ====================
function renderBoxingKing(el) {
  const ICONS = ["🥊", "🏆", "🔔", "🩳", "💪", "⭐"];
  let combo = 1;
  let spinning = false;
  let grid = Array(15).fill(0).map((_, i) => ICONS[i % ICONS.length]);

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#7f1d1d] to-[#1f0407] border-2 border-amber-400 p-3 cabinet-glow space-y-2">
        <div class="flex justify-between items-center">
          <span class="text-xs font-black text-amber-300">🥊 BOXING KING</span>
          <span id="bk-combo" class="bg-amber-400 text-[#240406] text-[10px] font-black px-2 py-0.5 rounded-full">COMBO x1</span>
        </div>

        <div id="bk-grid" class="grid grid-cols-5 gap-1.5 bg-black/50 p-2 rounded-xl border border-amber-500/30">
          ${grid.map(ic => `<div class="h-12 rounded-lg bg-[#3b090d] border border-amber-400/30 flex items-center justify-center text-2xl">${ic}</div>`).join("")}
        </div>

        <p id="bk-status" class="text-center text-xs font-extrabold text-amber-300">Land 3 Championship Belts for KO Bonus!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinBoxingKing()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">PUNCH 🥊</button>`
      )}
    </div>
  `;

  window.spinBoxingKing = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    playTone(420, 0.08, "square");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 5.0 });
    grid = Array(15).fill(0).map(() => ICONS[Math.floor(Math.random() * ICONS.length)]);

    if (outcome.isWin) {
      combo = Math.min(5, combo + 1);
      grid[5] = "🏆"; grid[6] = "🏆"; grid[7] = "🏆";
      RoyalEngine.creditWin(outcome.winAmount, "Boxing King", combo >= 3);
      b1CoinBurst(16);
      document.getElementById("bk-status").innerText = `KNOCKOUT WIN +₹${outcome.winAmount}!`;
    } else {
      combo = 1;
      document.getElementById("bk-status").innerText = "Keep swinging for KO Combo!";
    }
    document.getElementById("bk-combo").innerText = `COMBO x${combo}`;
    document.getElementById("bk-grid").innerHTML = grid.map((ic, idx) => `
      <div class="h-12 rounded-lg ${outcome.isWin && idx >= 5 && idx <= 7 ? 'bg-amber-500/40 border-amber-300' : 'bg-[#3b090d] border-amber-400/30'} border flex items-center justify-center text-2xl reel-pop">${ic}</div>
    `).join("");
    spinning = false;
  };
}

// ==================== 20. GOLDEN EMPIRE ====================
function renderGoldenEmpire(el) {
  const ICONS = ["🗿", "🌞", "🐆", "🐍", "👑", "💠"];
  let spinning = false;
  let grid = Array(15).fill(0).map((_, i) => ICONS[i % ICONS.length]);

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#78350f] to-[#271003] border-2 border-amber-400 p-3 cabinet-glow space-y-2">
        <div class="text-center text-xs font-black gold-text uppercase">🗿 GOLDEN EMPIRE AZTEC</div>
        <div id="ge-grid" class="grid grid-cols-5 gap-1.5 bg-black/50 p-2 rounded-xl border border-amber-400/40">
          ${grid.map(ic => `<div class="h-12 rounded-lg bg-amber-950/70 border border-amber-500/30 flex items-center justify-center text-2xl">${ic}</div>`).join("")}
        </div>
        <p id="ge-status" class="text-center text-xs font-extrabold text-amber-300">Sun Idols unlock Golden Frame Wilds!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinGoldenEmpire()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">SPIN</button>`
      )}
    </div>
  `;

  window.spinGoldenEmpire = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    playTone(500, 0.07, "triangle");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 4.5 });
    grid = Array(15).fill(0).map(() => ICONS[Math.floor(Math.random() * ICONS.length)]);

    if (outcome.isWin) {
      grid[1] = "🌞"; grid[6] = "🌞"; grid[11] = "🌞";
      RoyalEngine.creditWin(outcome.winAmount, "Golden Empire", outcome.multiplier >= 2.2);
      b1CoinBurst(16);
      document.getElementById("ge-status").innerText = `AZTEC TREASURE +₹${outcome.winAmount}!`;
    } else {
      document.getElementById("ge-status").innerText = "Spin again to awaken the Sun Idol!";
    }
    document.getElementById("ge-grid").innerHTML = grid.map(ic => `
      <div class="h-12 rounded-lg ${ic === '🌞' && outcome.isWin ? 'bg-amber-400/40 border-amber-300' : 'bg-amber-950/70 border-amber-500/30'} border flex items-center justify-center text-2xl reel-pop">${ic}</div>
    `).join("");
    spinning = false;
  };
}

// ==================== 21. ROMA X ====================
function renderRomaX(el) {
  const ICONS = ["⚔️", "🛡️", "🏛️", "🦁", "👑", "🍇"];
  let spinning = false;
  let grid = Array(15).fill(0).map((_, i) => ICONS[i % ICONS.length]);

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#7c2d12] to-[#290d05] border-2 border-amber-400 p-3 cabinet-glow space-y-2">
        <div class="flex justify-between items-center">
          <span class="text-xs font-black text-amber-300">⚔️ ROMA X COLOSSEUM</span>
          <span class="text-[10px] font-black bg-amber-400 text-[#240406] px-2 py-0.5 rounded">LION DUEL</span>
        </div>
        <div id="rx-grid" class="grid grid-cols-5 gap-1.5 bg-black/50 p-2 rounded-xl border border-amber-500/30">
          ${grid.map(ic => `<div class="h-12 rounded-lg bg-[#3f1408] border border-amber-400/30 flex items-center justify-center text-2xl">${ic}</div>`).join("")}
        </div>
        <p id="rx-status" class="text-center text-xs font-extrabold text-amber-300">Match Gladiator Swords to defeat the Lion!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinRomaX()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">ATTACK ⚔️</button>`
      )}
    </div>
  `;

  window.spinRomaX = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    playTone(470, 0.07, "sawtooth");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 4.5 });
    grid = Array(15).fill(0).map(() => ICONS[Math.floor(Math.random() * ICONS.length)]);

    if (outcome.isWin) {
      grid[5] = "⚔️"; grid[6] = "🦁"; grid[7] = "⚔️";
      RoyalEngine.creditWin(outcome.winAmount, "Roma X", outcome.multiplier >= 2.2);
      b1CoinBurst(16);
      document.getElementById("rx-status").innerText = `GLADIATOR VICTORY +₹${outcome.winAmount}!`;
    } else {
      document.getElementById("rx-status").innerText = "Strike again for Colosseum Bonus!";
    }
    document.getElementById("rx-grid").innerHTML = grid.map((ic, idx) => `
      <div class="h-12 rounded-lg ${outcome.isWin && idx >= 5 && idx <= 7 ? 'bg-amber-500/40 border-amber-300' : 'bg-[#3f1408] border-amber-400/30'} border flex items-center justify-center text-2xl reel-pop">${ic}</div>
    `).join("");
    spinning = false;
  };
}

// ==================== 22. CRAZY 777 ====================
function renderCrazy777(el) {
  const SYMS = ["7️⃣", "💎", "🔔", "🍒"];
  let spinning = false;

  el.innerHTML = `
    <div class="space-y-2.5 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#701a75] to-[#240529] border-2 border-amber-400 p-3.5 text-center space-y-3 cabinet-glow">
        <div class="text-xs font-black gold-text uppercase tracking-widest">7️⃣ CRAZY 777 NEON</div>

        <div class="grid grid-cols-4 gap-2 bg-black/60 p-3 rounded-xl border border-pink-400/40">
          <div id="c7-r1" class="h-16 rounded-xl bg-purple-950 border border-amber-400/40 flex items-center justify-center text-3xl">7️⃣</div>
          <div id="c7-r2" class="h-16 rounded-xl bg-purple-950 border border-amber-400/40 flex items-center justify-center text-3xl">7️⃣</div>
          <div id="c7-r3" class="h-16 rounded-xl bg-purple-950 border border-amber-400/40 flex items-center justify-center text-3xl">7️⃣</div>
          <div id="c7-sp" class="h-16 rounded-xl gold-gradient text-[#240406] flex items-center justify-center text-base font-black">5X</div>
        </div>

        <p id="c7-status" class="text-xs font-extrabold text-amber-300">Triple 777 + 4th Reel Multiplier!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinCrazy777()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">SPIN 777</button>`
      )}
    </div>
  `;

  window.spinCrazy777 = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    playTone(620, 0.06, "sine");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 5.0 });

    const r1 = document.getElementById("c7-r1");
    const r2 = document.getElementById("c7-r2");
    const r3 = document.getElementById("c7-r3");
    const sp = document.getElementById("c7-sp");

    if (outcome.isWin) {
      r1.innerText = "7️⃣"; r2.innerText = "7️⃣"; r3.innerText = "7️⃣";
      sp.innerText = `${outcome.multiplier}X`;
      RoyalEngine.creditWin(outcome.winAmount, "Crazy 777", outcome.multiplier >= 2.2);
      b1CoinBurst(16);
      document.getElementById("c7-status").innerText = `CRAZY 777 HIT +₹${outcome.winAmount}!`;
    } else {
      r1.innerText = SYMS[0]; r2.innerText = SYMS[2]; r3.innerText = SYMS[3];
      sp.innerText = "--";
      document.getElementById("c7-status").innerText = "Spin again for Triple 777!";
    }
    [r1, r2, r3, sp].forEach(x => {
      x.classList.remove("reel-pop");
      void x.offsetWidth;
      x.classList.add("reel-pop");
    });
    spinning = false;
  };
}

// ==================== 23. SWEET BONANZA 1000 ====================
function renderSweetBonanza(el) {
  const CANDIES = ["🍭", "🍇", "🍉", "🍎", "🍌", "💎"];
  let spinning = false;
  let grid = Array(20).fill(0).map((_, i) => CANDIES[i % CANDIES.length]);

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#831843] to-[#2e0617] border-2 border-amber-400 p-3 cabinet-glow space-y-2">
        <div class="flex justify-between items-center">
          <span class="text-xs font-black text-pink-200">🍭 SWEET BONANZA 1000</span>
          <span id="sb-bomb-tag" class="text-[10px] font-black bg-amber-400 text-[#240406] px-2 py-0.5 rounded-full">BOMB 1000X</span>
        </div>

        <div id="sb-grid" class="grid grid-cols-5 gap-1.5 bg-black/45 p-2 rounded-xl border border-pink-400/30">
          ${grid.map(c => `<div class="h-11 rounded-lg bg-pink-950/70 border border-pink-400/25 flex items-center justify-center text-xl">${c}</div>`).join("")}
        </div>

        <p id="sb-status" class="text-center text-xs font-extrabold text-amber-300">Rainbow Multiplier Bombs boost every tumble!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinSweetBonanza()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">TUMBLE 🍭</button>`
      )}
    </div>
  `;

  window.spinSweetBonanza = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    playTone(680, 0.06, "triangle");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 6.0 });
    grid = Array(20).fill(0).map(() => CANDIES[Math.floor(Math.random() * CANDIES.length)]);

    if (outcome.isWin) {
      grid[2] = "💣"; grid[7] = "🍭"; grid[8] = "🍭"; grid[12] = "💣";
      document.getElementById("sb-bomb-tag").innerText = `💣 ${outcome.multiplier}X HIT!`;
      RoyalEngine.creditWin(outcome.winAmount, "Sweet Bonanza", outcome.multiplier >= 2.2);
      b1CoinBurst(18);
      document.getElementById("sb-status").innerText = `SWEET TUMBLE +₹${outcome.winAmount}!`;
    } else {
      document.getElementById("sb-bomb-tag").innerText = "BOMB 1000X";
      document.getElementById("sb-status").innerText = "Tumble again for Rainbow Bombs!";
    }

    document.getElementById("sb-grid").innerHTML = grid.map(c => `
      <div class="h-11 rounded-lg ${c === '💣' ? 'bg-amber-400/40 border-amber-300' : 'bg-pink-950/70 border-pink-400/25'} border flex items-center justify-center text-xl reel-pop">${c}</div>
    `).join("");
    spinning = false;
  };
}