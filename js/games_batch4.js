// ROYAL66 BATCH-4: 10 More High-Feature Games (Zeppelin Gold, Mahjong Ways 2, Cup Shuffle, Royal Derby, Bullseye Archery, Crazy Bonus, Rummy Duel, Street Craps, Gem Miner X, Goal Crash X)
const _prevMountBatch3 = window.mountRoyalGame;

window.mountRoyalGame = function (gameId) {
  if (typeof cleanupRoyalGame === "function") cleanupRoyalGame();
  const container = document.getElementById("stage-game-canvas");
  if (!container) return;

  if (gameId === "zeppelin") renderZeppelin(container);
  else if (gameId === "mahjongways") renderMahjongWays(container);
  else if (gameId === "goldenshuffle") renderGoldenShuffle(container);
  else if (gameId === "royalderby") renderRoyalDerby(container);
  else if (gameId === "bullseye") renderBullseyeArchery(container);
  else if (gameId === "crazywheel") renderCrazyBonus(container);
  else if (gameId === "rummyduel") renderRummyDuel(container);
  else if (gameId === "streetcraps") renderStreetCraps(container);
  else if (gameId === "gemminer") renderGemMiner(container);
  else if (gameId === "goalcrash") renderGoalCrash(container);
  else if (typeof _prevMountBatch3 === "function") _prevMountBatch3(gameId);
};

function b4TrackTimer(id) {
  return typeof registerTimer === "function" ? registerTimer(id) : id;
}

function b4CoinBurst(count) {
  if (typeof spawnCoinBurst === "function") spawnCoinBurst(count);
}

// ==================== 44. ZEPPELIN GOLD ====================
function renderZeppelin(el) {
  let flying = false;
  let mult = 1.00;
  let crashPoint = 1.85;
  let cloudX = 0;
  let zpTimer = null;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="h-52 rounded-2xl bg-[#180a1c] border-2 border-amber-400/70 relative overflow-hidden shadow-2xl">
        <canvas id="zp-canvas" width="380" height="208" class="w-full h-full block"></canvas>
        <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div id="zp-mult" class="text-4xl font-black gold-text drop-shadow">1.00x</div>
          <p id="zp-status" class="text-[11px] font-bold text-amber-200 mt-1">Cash Out before the Zeppelin pops!</p>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button id="zp-btn" onclick="handleZeppelin()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow active:scale-95">FLY AIRSHIP 🎈</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("zp-canvas");
  const ctx = canvas.getContext("2d");

  function drawSky(crashed) {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#1e1b4b");
    grad.addColorStop(1, "#4c1d95");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    if (flying) cloudX = (cloudX - 2.2 + W) % W;
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    [0, 140, 280].forEach((offset, i) => {
      const cx = (cloudX + offset) % W;
      ctx.beginPath();
      ctx.arc(cx, 45 + i * 35, 22, 0, Math.PI * 2);
      ctx.arc(cx + 18, 45 + i * 35, 16, 0, Math.PI * 2);
      ctx.fill();
    });

    const prog = Math.min(1, (mult - 1) / 3.4);
    const zx = 45 + prog * (W - 110);
    const zy = H - 35 - Math.pow(prog, 0.82) * (H - 75);

    ctx.strokeStyle = crashed ? "#f43f5e" : "#facc15";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(25, H - 20);
    ctx.quadraticCurveTo(zx * 0.5, H - 20, zx, zy);
    ctx.stroke();

    ctx.font = "34px Arial";
    ctx.fillText(crashed ? "💥" : "🎈", zx - 15, zy + 8);
  }
  drawSky(false);

  window.handleZeppelin = () => {
    const btn = document.getElementById("zp-btn");
    const multEl = document.getElementById("zp-mult");
    const statusEl = document.getElementById("zp-status");

    if (!flying) {
      if (!RoyalEngine.placeBet(currentBet)) return;
      flying = true;
      mult = 1.00;
      playTone(520, 0.08, "sine");

      const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.45, maxMult: 5.0 });
      crashPoint = outcome.isWin ? Math.max(1.55, outcome.multiplier + 0.35) : +(1.02 + Math.random() * 0.22).toFixed(2);

      btn.className = "flex-1 bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = `CASH OUT ₹${currentBet}`;
      statusEl.innerText = "Zeppelin ascending...";

      zpTimer = b4TrackTimer(setInterval(() => {
        if (!flying) {
          clearInterval(zpTimer);
          return;
        }
        mult = +(mult + (mult < 2 ? 0.03 : 0.06)).toFixed(2);
        multEl.innerText = `${mult.toFixed(2)}x`;
        btn.innerText = `CASH OUT ₹${(currentBet * mult).toFixed(1)}`;
        drawSky(false);

        if (mult >= crashPoint) {
          flying = false;
          clearInterval(zpTimer);
          multEl.innerText = `${crashPoint.toFixed(2)}x`;
          statusEl.innerText = "POPPED IN MID-AIR!";
          drawSky(true);
          playTone(135, 0.25, "sawtooth");
          btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
          btn.innerText = "FLY AIRSHIP 🎈";
        }
      }, 75));
    } else {
      flying = false;
      clearInterval(zpTimer);
      const win = +(currentBet * mult).toFixed(2);
      RoyalEngine.creditWin(win, "Zeppelin Gold", mult >= 2.0);
      b4CoinBurst(16);
      statusEl.innerText = `CASHED OUT +₹${win} (${mult.toFixed(2)}x)!`;
      btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = "FLY AIRSHIP 🎈";
    }
  };
}

// ==================== 45. MAHJONG WAYS 2 ====================
function renderMahjongWays(el) {
  const TILES = ["🀄", "🀅", "🀆", "🀇", "🀈", "🀉"];
  let multIdx = 0;
  let spinning = false;
  let grid = Array(20).fill(0).map((_, i) => ({ icon: TILES[i % TILES.length], gold: i % 5 === 2 }));

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#065f46] to-[#022c22] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <div class="grid grid-cols-4 gap-1 text-center text-[10px] font-black bg-black/50 p-1 rounded-xl border border-amber-400/30">
          <span id="mj-m0" class="py-1 rounded bg-amber-400 text-[#240406]">x1</span>
          <span id="mj-m1" class="py-1 rounded text-amber-200">x2</span>
          <span id="mj-m2" class="py-1 rounded text-amber-200">x3</span>
          <span id="mj-m3" class="py-1 rounded text-amber-200">x5</span>
        </div>

        <div id="mj-grid" class="grid grid-cols-5 gap-1.5 bg-black/45 p-2 rounded-xl border border-emerald-400/30"></div>

        <p id="mj-status" class="text-center text-xs font-extrabold text-amber-300">Gold Mahjong tiles transform into Wilds!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinMahjongWays()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">SPIN 🀄</button>`
      )}
    </div>
  `;

  function drawMJGrid() {
    document.getElementById("mj-grid").innerHTML = grid.map(t => `
      <div class="h-11 rounded-lg ${t.gold ? 'bg-gradient-to-b from-amber-300 to-amber-500 border-white' : 'bg-amber-50 border-emerald-500/40'} border flex items-center justify-center text-2xl shadow reel-pop">
        ${t.icon}
      </div>
    `).join("");
  }
  drawMJGrid();

  window.spinMahjongWays = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    playTone(580, 0.06, "triangle");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 5.0 });
    grid = Array(20).fill(0).map(() => ({
      icon: TILES[Math.floor(Math.random() * TILES.length)],
      gold: Math.random() < 0.25
    }));

    if (outcome.isWin) {
      multIdx = Math.min(3, multIdx + 1);
      grid[6] = { icon: "🀄", gold: true };
      grid[7] = { icon: "🀄", gold: true };
      grid[8] = { icon: "🀄", gold: true };
      RoyalEngine.creditWin(outcome.winAmount, "Mahjong Ways 2", multIdx >= 2);
      b4CoinBurst(16);
      document.getElementById("mj-status").innerText = `GOLDEN WAYS WIN +₹${outcome.winAmount}!`;
    } else {
      multIdx = 0;
      document.getElementById("mj-status").innerText = "Spin again to climb x1 → x5!";
    }

    [0, 1, 2, 3].forEach(i => {
      document.getElementById(`mj-m${i}`).className = i === multIdx ? "py-1 rounded bg-amber-400 text-[#240406] reel-pop" : "py-1 rounded text-amber-200";
    });
    drawMJGrid();
    spinning = false;
  };
}

// ==================== 46. GOLDEN CUP SHUFFLE ====================
function renderGoldenShuffle(el) {
  let state = "IDLE";
  let cupX = [75, 180, 285];
  let diamondCup = 1;
  let showDiamond = true;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#78350f] to-[#271003] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <div class="flex justify-between text-xs font-black px-1">
          <span class="text-amber-300">🏆 GOLDEN CUP SHUFFLE</span>
          <span class="bg-amber-400 text-black px-2 py-0.5 rounded-full text-[10px]">PAYS 2.80x</span>
        </div>

        <canvas id="cup-canvas" width="360" height="165" class="w-full h-40 rounded-xl bg-black/50 border border-amber-400/35 block"></canvas>

        <p id="cs-status" class="text-center text-xs font-extrabold text-amber-300">Tap SHUFFLE, track the Diamond, then pick a Cup!</p>

        <div class="grid grid-cols-3 gap-2">
          <button onclick="pickCup(0)" class="py-2 rounded-xl bg-amber-500/30 border border-amber-300 text-xs font-black text-white">CUP 1</button>
          <button onclick="pickCup(1)" class="py-2 rounded-xl bg-amber-500/30 border border-amber-300 text-xs font-black text-white">CUP 2</button>
          <button onclick="pickCup(2)" class="py-2 rounded-xl bg-amber-500/30 border border-amber-300 text-xs font-black text-white">CUP 3</button>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="startCupShuffle()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">SHUFFLE 🏆</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("cup-canvas");
  const ctx = canvas.getContext("2d");

  function drawCupsFrame() {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = "#3b090d";
    ctx.fillRect(0, H - 34, W, 34);

    [0, 1, 2].forEach(idx => {
      const cx = cupX[idx];
      const liftY = showDiamond && idx === diamondCup ? -34 : 0;

      if (showDiamond && idx === diamondCup) {
        ctx.font = "28px Arial";
        ctx.textAlign = "center";
        ctx.fillText("💎", cx, H - 38);
      }

      ctx.fillStyle = "#facc15";
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 22, H - 34 + liftY);
      ctx.lineTo(cx - 15, H - 84 + liftY);
      ctx.lineTo(cx + 15, H - 84 + liftY);
      ctx.lineTo(cx + 22, H - 34 + liftY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#240406";
      ctx.font = "900 14px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(String(idx + 1), cx, H - 54 + liftY);
    });

    activeRafId = requestAnimationFrame(drawCupsFrame);
  }
  activeRafId = requestAnimationFrame(drawCupsFrame);

  window.startCupShuffle = () => {
    if (state !== "IDLE") return;
    if (!RoyalEngine.placeBet(currentBet)) return;

    state = "SHUFFLING";
    showDiamond = false;
    document.getElementById("cs-status").innerText = "Watch closely... Shuffling cups!";

    let swaps = 0;
    const swapTimer = b4TrackTimer(setInterval(() => {
      swaps++;
      playTone(460 + swaps * 35, 0.05, "triangle");
      const temp = cupX[0];
      cupX[0] = cupX[2];
      cupX[2] = cupX[1];
      cupX[1] = temp;

      if (swaps >= 7) {
        clearInterval(swapTimer);
        cupX = [75, 180, 285];
        state = "PICKING";
        document.getElementById("cs-status").innerText = "Which Cup hides the Diamond? Tap 1, 2, or 3!";
      }
    }, 180));
  };

  window.pickCup = (chosenIdx) => {
    if (state !== "PICKING") return;
    state = "IDLE";
    showDiamond = true;

    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 2.8, maxMult: 2.8 });
    if (outcome.isWin) {
      diamondCup = chosenIdx;
      const win = +(currentBet * 2.8).toFixed(2);
      RoyalEngine.creditWin(win, "Cup Shuffle", true);
      b4CoinBurst(16);
      document.getElementById("cs-status").innerText = `💎 FOUND IT IN CUP ${chosenIdx + 1}! Won +₹${win}!`;
    } else {
      diamondCup = (chosenIdx + 1) % 3;
      playTone(145, 0.22, "sawtooth");
      document.getElementById("cs-status").innerText = `Empty! Diamond was under Cup ${diamondCup + 1}.`;
    }
  };
}

// ==================== 47. ROYAL DERBY RACE ====================
function renderRoyalDerby(el) {
  let selectedHorse = 0;
  let racing = false;
  let pos = [24, 24, 24, 24];
  const HORSES = [
    { name: "#1 RED", color: "#ef4444" },
    { name: "#2 GOLD", color: "#facc15" },
    { name: "#3 GREEN", color: "#10b981" },
    { name: "#4 BLUE", color: "#38bdf8" }
  ];

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#064e3b] to-[#022c22] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <div class="flex justify-between text-xs font-black px-1">
          <span class="text-amber-300">🐎 ROYAL DERBY (3.75x)</span>
          <span id="rd-status" class="text-[10px] text-emerald-200">Pick your champion horse!</span>
        </div>

        <canvas id="derby-canvas" width="360" height="165" class="w-full h-40 rounded-xl bg-[#14532d] border border-amber-400/35 block"></canvas>

        <div class="grid grid-cols-4 gap-1.5 text-center text-[10px] font-black">
          ${HORSES.map((h, i) => `
            <button onclick="pickDerbyHorse(${i})" id="rd-h-${i}" class="py-1.5 rounded-xl border ${i === selectedHorse ? 'border-2 border-amber-300 bg-amber-500/40 text-white' : 'border-white/20 bg-black/50 text-amber-200'}">
              🐎 ${h.name}
            </button>
          `).join("")}
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="startDerbyRace()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">START RACE 🏁</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("derby-canvas");
  const ctx = canvas.getContext("2d");

  function drawDerbyTrack() {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(W - 32, 0, 6, H);

    for (let i = 0; i < 4; i++) {
      const ly = 14 + i * 38;
      ctx.strokeStyle = "rgba(255,255,255,0.25)";
      ctx.beginPath();
      ctx.moveTo(0, ly + 30);
      ctx.lineTo(W, ly + 30);
      ctx.stroke();

      ctx.fillStyle = HORSES[i].color;
      ctx.font = "bold 10px sans-serif";
      ctx.fillText(`#${i + 1}`, 8, ly + 20);

      ctx.font = "24px Arial";
      ctx.fillText("🐎", pos[i], ly + 22);
    }

    activeRafId = requestAnimationFrame(drawDerbyTrack);
  }
  activeRafId = requestAnimationFrame(drawDerbyTrack);

  window.pickDerbyHorse = (idx) => {
    if (racing) return;
    selectedHorse = idx;
    [0, 1, 2, 3].forEach(i => {
      document.getElementById(`rd-h-${i}`).className = i === selectedHorse
        ? "py-1.5 rounded-xl border-2 border-amber-300 bg-amber-500/40 text-white"
        : "py-1.5 rounded-xl border border-white/20 bg-black/50 text-amber-200";
    });
    playTone(600, 0.04, "sine");
  };

  window.startDerbyRace = () => {
    if (racing) return;
    if (!RoyalEngine.placeBet(currentBet)) return;

    racing = true;
    pos = [24, 24, 24, 24];
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 3.75, maxMult: 3.75 });
    const winnerIdx = outcome.isWin ? selectedHorse : (selectedHorse + 1) % 4;
    document.getElementById("rd-status").innerText = "Horses galloping!";

    const raceLoop = b4TrackTimer(setInterval(() => {
      for (let i = 0; i < 4; i++) {
        const boost = i === winnerIdx ? (4.5 + Math.random() * 4) : (2.5 + Math.random() * 4);
        pos[i] += boost;
      }

      if (Math.max(...pos) >= canvas.width - 42) {
        clearInterval(raceLoop);
        racing = false;
        if (winnerIdx === selectedHorse) {
          const win = +(currentBet * 3.75).toFixed(2);
          RoyalEngine.creditWin(win, "Royal Derby", true);
          b4CoinBurst(18);
          document.getElementById("rd-status").innerText = `🏆 ${HORSES[winnerIdx].name} WON! +₹${win}!`;
        } else {
          playTone(145, 0.22, "sawtooth");
          document.getElementById("rd-status").innerText = `${HORSES[winnerIdx].name} won! Bet again.`;
        }
      }
    }, 55));
  };
}

// ==================== 48. BULLSEYE ARCHERY ====================
function renderBullseyeArchery(el) {
  let targetX = 180;
  let dir = 1;
  let arrowFired = false;

  el.innerHTML = `
    <div class="space-y-2.5 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#1e3a8a] to-[#0f172a] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2 text-center">
        <div class="flex justify-between text-xs font-black px-1">
          <span class="text-amber-300">🏹 BULLSEYE ARCHERY</span>
          <span class="text-emerald-300">Gold Center = 10X!</span>
        </div>

        <canvas id="arch-canvas" width="360" height="185" class="w-full h-44 rounded-xl bg-[#0b1324] border border-amber-400/35 block"></canvas>

        <p id="ar-status" class="text-xs font-extrabold text-amber-300">Time your shot when target aligns with Center Bow!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="shootArcheryArrow()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">SHOOT ARROW 🏹</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("arch-canvas");
  const ctx = canvas.getContext("2d");

  function drawArcheryFrame() {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    if (!arrowFired) {
      targetX += dir * 4.5;
      if (targetX > W - 55 || targetX < 55) dir *= -1;
    }

    const rings = [
      { r: 46, c: "#38bdf8" },
      { r: 34, c: "#ef4444" },
      { r: 20, c: "#facc15" },
      { r: 8, c: "#ffffff" }
    ];
    rings.forEach(rg => {
      ctx.beginPath();
      ctx.arc(targetX, 62, rg.r, 0, Math.PI * 2);
      ctx.fillStyle = rg.c;
      ctx.fill();
    });

    ctx.strokeStyle = "rgba(250, 204, 21, 0.45)";
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(W / 2, 10);
    ctx.lineTo(W / 2, H - 20);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = "30px Arial";
    ctx.textAlign = "center";
    ctx.fillText("🏹", W / 2, arrowFired ? 74 : H - 14);

    activeRafId = requestAnimationFrame(drawArcheryFrame);
  }
  activeRafId = requestAnimationFrame(drawArcheryFrame);

  window.shootArcheryArrow = () => {
    if (arrowFired) return;
    if (!RoyalEngine.placeBet(currentBet)) return;

    arrowFired = true;
    playTone(680, 0.08, "triangle");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 2.0, maxMult: 10.0 });

    if (outcome.isWin) {
      targetX = 180 + (Math.random() * 14 - 7);
      const mult = outcome.multiplier >= 4 ? 5.0 : 2.2;
      const win = +(currentBet * mult).toFixed(2);
      RoyalEngine.creditWin(win, "Bullseye Archery", mult >= 5);
      b4CoinBurst(16);
      document.getElementById("ar-status").innerText = `🎯 BULLSEYE HIT (${mult}x)! Won +₹${win}!`;
    } else {
      targetX = 95;
      playTone(145, 0.22, "sawtooth");
      document.getElementById("ar-status").innerText = "Missed the target! Shoot again.";
    }

    b4TrackTimer(setTimeout(() => { arrowFired = false; }, 850));
  };
}

// ==================== 49. CRAZY TIME BONUS WHEEL ====================
function renderCrazyBonus(el) {
  const SLICES = [
    { lbl: "2x", mult: 2, c: "#0284c7" },
    { lbl: "COIN 8x", mult: 8, c: "#d97706" },
    { lbl: "2x", mult: 2, c: "#0284c7" },
    { lbl: "HUNT 15x", mult: 15, c: "#059669" },
    { lbl: "5x", mult: 5, c: "#7c3aed" },
    { lbl: "2x", mult: 2, c: "#0284c7" },
    { lbl: "5x", mult: 5, c: "#7c3aed" },
    { lbl: "CRAZY 50x", mult: 50, c: "#e11d48" }
  ];
  let selectedBonus = "COIN 8x";
  let angle = 0;
  let speed = 0.012;
  let spinning = false;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#701a75] to-[#1e0524] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <canvas id="cz-canvas" width="360" height="185" class="w-full h-44 rounded-xl bg-[#120317] border border-amber-400/35 block"></canvas>

        <p id="cz-status" class="text-center text-xs font-extrabold text-amber-300">Pick a Bonus Round &amp; Spin Crazy Wheel!</p>

        <div class="grid grid-cols-4 gap-1.5 text-center text-[10px] font-black">
          ${["2x", "5x", "COIN 8x", "CRAZY 50x"].map(lbl => `
            <button onclick="pickCrazySlice('${lbl}')" id="cz-s-${lbl}" class="py-1.5 rounded-xl border ${lbl === selectedBonus ? 'border-2 border-amber-300 bg-amber-500/40 text-white' : 'border-white/20 bg-black/50 text-amber-200'}">
              ${lbl}
            </button>
          `).join("")}
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinCrazyBonus()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">SPIN BONUS</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("cz-canvas");
  const ctx = canvas.getContext("2d");

  function drawCrazyFrame() {
    const W = canvas.width, H = canvas.height;
    const cx = W / 2, cy = H / 2 + 4, r = 80;
    ctx.clearRect(0, 0, W, H);

    angle += speed;
    if (spinning) {
      speed *= 0.985;
      if (speed < 0.004) {
        speed = 0.01;
      }
    }

    const step = (Math.PI * 2) / SLICES.length;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    SLICES.forEach((s, i) => {
      const a1 = i * step, a2 = (i + 1) * step;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r, a1, a2);
      ctx.closePath();
      ctx.fillStyle = s.c;
      ctx.fill();
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.save();
      ctx.rotate(a1 + step / 2);
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 10px sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(s.lbl, r - 7, 3);
      ctx.restore();
    });
    ctx.restore();

    ctx.beginPath();
    ctx.arc(cx, cy, 15, 0, Math.PI * 2);
    ctx.fillStyle = "#facc15";
    ctx.fill();

    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy - r - 6);
    ctx.lineTo(cx + 8, cy - r - 6);
    ctx.lineTo(cx, cy - r + 8);
    ctx.closePath();
    ctx.fill();

    activeRafId = requestAnimationFrame(drawCrazyFrame);
  }
  activeRafId = requestAnimationFrame(drawCrazyFrame);

  window.pickCrazySlice = (lbl) => {
    if (spinning) return;
    selectedBonus = lbl;
    ["2x", "5x", "COIN 8x", "CRAZY 50x"].forEach(k => {
      document.getElementById(`cz-s-${k}`).className = k === selectedBonus
        ? "py-1.5 rounded-xl border-2 border-amber-300 bg-amber-500/40 text-white"
        : "py-1.5 rounded-xl border border-white/20 bg-black/50 text-amber-200";
    });
    playTone(600, 0.04, "sine");
  };

  window.spinCrazyBonus = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    speed = 0.35;
    playTone(520, 0.08, "triangle");

    const targetObj = SLICES.find(s => s.lbl === selectedBonus);
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: targetObj.mult, maxMult: targetObj.mult });

    b4TrackTimer(setTimeout(() => {
      if (outcome.isWin) {
        const win = +(currentBet * targetObj.mult).toFixed(2);
        RoyalEngine.creditWin(win, "Crazy Bonus", targetObj.mult >= 8);
        b4CoinBurst(18);
        document.getElementById("cz-status").innerText = `🎉 HIT ${selectedBonus}! Won +₹${win}!`;
      } else {
        document.getElementById("cz-status").innerText = "Stopped on 2x! Spin again for Bonus Round.";
      }
      spinning = false;
    }, 1500));
  };
}

// ==================== 50. RUMMY POINT DUEL ====================
function renderRummyDuel(el) {
  let dealing = false;

  el.innerHTML = `
    <div class="space-y-2.5 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#065f46] to-[#022c22] border-2 border-amber-400 p-3 cabinet-glow space-y-2.5 text-center">
        <div class="text-xs font-black gold-text uppercase">🂢 INDIAN RUMMY FAST DUEL (1.95x)</div>

        <div class="bg-black/50 p-2.5 rounded-xl border border-amber-400/30 space-y-2">
          <div>
            <p class="text-[10px] font-bold text-rose-300">OPPONENT MELDS</p>
            <div id="rm-bot" class="flex justify-center gap-2 mt-1">
              ${[0, 1, 2].map(() => `<div class="w-12 h-16 rounded-lg bg-rose-950 border border-amber-400/40 flex items-center justify-center text-xl">🂠</div>`).join("")}
            </div>
          </div>

          <div>
            <p class="text-[10px] font-bold text-sky-300">YOUR RUMMY HAND</p>
            <div id="rm-you" class="flex justify-center gap-2 mt-1">
              ${[0, 1, 2].map(() => `<div class="w-12 h-16 rounded-lg bg-sky-950 border border-amber-400/40 flex items-center justify-center text-xl">🂠</div>`).join("")}
            </div>
          </div>
        </div>

        <p id="rm-status" class="text-xs font-extrabold text-amber-300">Pure Sequence beats Set &amp; High Cards!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="declareRummyDuel()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">DECLARE SHOW</button>`
      )}
    </div>
  `;

  function showRummyCards(id, cards) {
    document.getElementById(id).innerHTML = cards.map(c => {
      const red = c.includes("♥") || c.includes("♦");
      return `<div class="w-12 h-16 rounded-lg bg-white border-2 border-amber-400 flex items-center justify-center text-base font-black reel-pop ${red ? 'text-rose-600' : 'text-slate-900'}">${c}</div>`;
    }).join("");
  }

  window.declareRummyDuel = () => {
    if (dealing) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    dealing = true;
    playTone(580, 0.06, "triangle");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.95, maxMult: 1.95 });

    if (outcome.isWin) {
      showRummyCards("rm-you", ["A♠", "2♠", "3♠"]);
      showRummyCards("rm-bot", ["K♦", "9♣", "4♥"]);
      const win = +(currentBet * 1.95).toFixed(2);
      RoyalEngine.creditWin(win, "Rummy Duel", false);
      b4CoinBurst(16);
      document.getElementById("rm-status").innerText = `PURE SEQUENCE SHOW! Won +₹${win}!`;
    } else {
      showRummyCards("rm-you", ["J♣", "7♦", "2♠"]);
      showRummyCards("rm-bot", ["Q♥", "K♥", "A♥"]);
      document.getElementById("rm-status").innerText = "Opponent declared Pure Sequence first!";
    }
    dealing = false;
  };
}

// ==================== 51. STREET CRAPS VIP ====================
function renderStreetCraps(el) {
  let betZone = "PASS";
  let d1 = 4, d2 = 3;
  let rolling = false;

  el.innerHTML = `
    <div class="space-y-2.5 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#064e3b] to-[#022c22] border-2 border-amber-400 p-3 cabinet-glow space-y-2.5 text-center">
        <div class="text-xs font-black gold-text uppercase">🎲 STREET CRAPS VIP TABLE</div>

        <div class="flex justify-center gap-4 py-2 bg-black/50 rounded-xl border border-amber-400/30">
          <div id="sc2-d1" class="w-14 h-14 rounded-xl bg-white text-[#240406] flex items-center justify-center text-3xl font-black shadow">4</div>
          <div id="sc2-d2" class="w-14 h-14 rounded-xl bg-white text-[#240406] flex items-center justify-center text-3xl font-black shadow">3</div>
        </div>

        <p id="sc2-status" class="text-xs font-extrabold text-amber-300">Roll 7 or 11 on Pass Line, or hit Snake Eyes (20x)!</p>

        <div class="grid grid-cols-4 gap-1.5 text-[10px] font-black">
          <button onclick="pickCrapsZone('PASS')" id="sc2-z-PASS" class="py-2 rounded-xl border-2 border-amber-300 bg-emerald-600 text-white">PASS 7/11<br/>2.00x</button>
          <button onclick="pickCrapsZone('FIELD')" id="sc2-z-FIELD" class="py-2 rounded-xl border border-amber-400/30 bg-black/50 text-amber-200">FIELD<br/>2.50x</button>
          <button onclick="pickCrapsZone('YO11')" id="sc2-z-YO11" class="py-2 rounded-xl border border-amber-400/30 bg-black/50 text-sky-300">YO-11<br/>10.00x</button>
          <button onclick="pickCrapsZone('SNAKE')" id="sc2-z-SNAKE" class="py-2 rounded-xl border border-amber-400/30 bg-black/50 text-rose-300">1-1 EYES<br/>20.00x</button>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button onclick="shootStreetCraps()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">SHOOT DICE 🎲</button>`
      )}
    </div>
  `;

  window.pickCrapsZone = (z) => {
    if (rolling) return;
    betZone = z;
    ["PASS", "FIELD", "YO11", "SNAKE"].forEach(k => {
      document.getElementById(`sc2-z-${k}`).className = k === betZone
        ? "py-2 rounded-xl border-2 border-amber-300 bg-emerald-600 text-white"
        : "py-2 rounded-xl border border-amber-400/30 bg-black/50 text-amber-200";
    });
    playTone(600, 0.04, "sine");
  };

  window.shootStreetCraps = () => {
    if (rolling) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    rolling = true;
    playTone(500, 0.08, "triangle");
    const multMap = { PASS: 2.0, FIELD: 2.5, YO11: 10.0, SNAKE: 20.0 };
    const mult = multMap[betZone];
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: mult, maxMult: mult });

    if (outcome.isWin) {
      if (betZone === "SNAKE") { d1 = 1; d2 = 1; }
      else if (betZone === "YO11") { d1 = 6; d2 = 5; }
      else if (betZone === "FIELD") { d1 = 5; d2 = 4; }
      else { d1 = 4; d2 = 3; }

      const win = +(currentBet * mult).toFixed(2);
      RoyalEngine.creditWin(win, "Street Craps", mult >= 10);
      b4CoinBurst(16);
      document.getElementById("sc2-status").innerText = `🎲 ROLLED ${d1 + d2}! Won +₹${win}!`;
    } else {
      d1 = 2; d2 = 2;
      document.getElementById("sc2-status").innerText = "Rolled 4 — Shooter missed! Shoot again.";
    }

    const e1 = document.getElementById("sc2-d1");
    const e2 = document.getElementById("sc2-d2");
    e1.innerText = d1;
    e2.innerText = d2;
    [e1, e2].forEach(x => { x.classList.remove("reel-pop"); void x.offsetWidth; x.classList.add("reel-pop"); });
    rolling = false;
  };
}

// ==================== 52. GEM MINER X ====================
function renderGemMiner(el) {
  const DEPTHS = [1.4, 2.1, 3.2, 5.0, 9.0, 20.0];
  let active = false;
  let depth = 0;
  let safeDepths = 0;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#451a03] to-[#1c0a02] border-2 border-amber-400 p-3 cabinet-glow space-y-2">
        <div class="flex justify-between items-center text-xs font-black">
          <span class="text-amber-300">⛏️ GEM MINER X</span>
          <span id="gm-depth-lbl" class="text-emerald-300">Depth: 0m</span>
        </div>

        <div id="gm-shaft" class="space-y-1.5">
          ${DEPTHS.map((m, i) => `
            <div id="gm-row-${i}" class="h-8 rounded-lg bg-black/55 border border-amber-500/30 px-3 flex items-center justify-between text-xs font-black">
              <span class="text-amber-200">${(i + 1) * 100}m Underground</span>
              <span class="text-amber-400">${m}x</span>
            </div>
          `).join("")}
        </div>

        <p id="gm-status" class="text-center text-xs font-extrabold text-amber-300">Dig deeper for Rubies &amp; Cash Out before Dynamite!</p>
      </div>

      ${renderBetBarHTML(
        `<div class="flex gap-1.5 flex-1">
          <button id="gm-dig-btn" onclick="digMineLayer()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow">START DIG ⛏️</button>
          <button id="gm-cash-btn" onclick="cashOutGemMiner()" class="hidden bg-emerald-500 text-slate-950 font-black px-3 py-2.5 rounded-xl text-xs shadow">CASH ₹0</button>
        </div>`
      )}
    </div>
  `;

  window.digMineLayer = () => {
    if (!active) {
      if (!RoyalEngine.placeBet(currentBet)) return;
      active = true;
      depth = 0;
      const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.4, maxMult: 5.0 });
      safeDepths = outcome.isWin ? Math.min(5, Math.floor(Math.random() * 3) + 1) : 0;

      DEPTHS.forEach((m, i) => {
        const r = document.getElementById(`gm-row-${i}`);
        r.className = "h-8 rounded-lg bg-black/55 border border-amber-500/30 px-3 flex items-center justify-between text-xs font-black";
        r.innerHTML = `<span class="text-amber-200">${(i + 1) * 100}m Underground</span><span class="text-amber-400">${m}x</span>`;
      });
      document.getElementById("gm-dig-btn").innerText = "DIG DEEPER ⛏️";
      document.getElementById("gm-cash-btn").classList.add("hidden");
    }

    const rowEl = document.getElementById(`gm-row-${depth}`);
    if (depth < safeDepths) {
      const m = DEPTHS[depth];
      const winVal = (currentBet * m).toFixed(1);
      playTone(580 + depth * 80, 0.08, "triangle");
      rowEl.className = "h-8 rounded-lg bg-emerald-600/45 border-2 border-emerald-400 px-3 flex items-center justify-between text-xs font-black reel-pop";
      rowEl.innerHTML = `<span class="text-white">💎 RUBY VEIN FOUND!</span><span class="text-emerald-300">${m}x</span>`;

      depth++;
      document.getElementById("gm-depth-lbl").innerText = `Depth: ${depth * 100}m`;
      document.getElementById("gm-status").innerText = `Cash Out ₹${winVal} or dig to ${(depth + 1) * 100}m!`;
      const cBtn = document.getElementById("gm-cash-btn");
      cBtn.classList.remove("hidden");
      cBtn.innerText = `CASH ₹${winVal}`;

      if (depth >= DEPTHS.length) cashOutGemMiner();
    } else {
      active = false;
      playTone(135, 0.28, "sawtooth");
      rowEl.className = "h-8 rounded-lg bg-rose-700/70 border-2 border-rose-400 px-3 flex items-center justify-between text-xs font-black reel-pop";
      rowEl.innerHTML = `<span class="text-white">🧨 DYNAMITE BLAST!</span><span class="text-rose-200">BUST</span>`;
      document.getElementById("gm-status").innerText = "Mine collapsed! Tap START DIG to try again.";
      document.getElementById("gm-dig-btn").innerText = "START DIG ⛏️";
      document.getElementById("gm-cash-btn").classList.add("hidden");
    }
  };

  window.cashOutGemMiner = () => {
    if (!active || depth === 0) return;
    active = false;
    const m = DEPTHS[depth - 1];
    const win = +(currentBet * m).toFixed(2);
    RoyalEngine.creditWin(win, "Gem Miner X", m >= 3.2);
    b4CoinBurst(16);
    document.getElementById("gm-status").innerText = `🏆 EXTRACTED +₹${win}!`;
    document.getElementById("gm-dig-btn").innerText = "START DIG ⛏️";
    document.getElementById("gm-cash-btn").classList.add("hidden");
  };
}

// ==================== 53. GOAL CRASH X ====================
function renderGoalCrash(el) {
  let flying = false;
  let mult = 1.00;
  let crashPoint = 1.85;
  let gcTimer = null;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="h-52 rounded-2xl bg-[#042f2e] border-2 border-emerald-400/70 relative overflow-hidden shadow-2xl">
        <canvas id="gc-canvas" width="380" height="208" class="w-full h-full block"></canvas>
        <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div id="gc-mult" class="text-4xl font-black gold-text drop-shadow">1.00x</div>
          <p id="gc-status" class="text-[11px] font-bold text-emerald-200 mt-1">Cash Out before the Referee blows Whistle!</p>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button id="gc-btn" onclick="handleGoalCrash()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow active:scale-95">KICK BALL ⚽</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("gc-canvas");
  const ctx = canvas.getContext("2d");

  function drawPitch(whistle) {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = "#064e3b";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(255,255,255,0.2)";
    ctx.strokeRect(16, 16, W - 32, H - 32);

    const prog = Math.min(1, (mult - 1) / 3.4);
    const bx = 40 + prog * (W - 95);
    const by = H - 32 - Math.pow(prog, 0.8) * (H - 72);

    ctx.strokeStyle = whistle ? "#f43f5e" : "#34d399";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(30, H - 24);
    ctx.quadraticCurveTo(bx * 0.5, H - 24, bx, by);
    ctx.stroke();

    ctx.font = "30px Arial";
    ctx.fillText(whistle ? "🟥📣" : "⚽🔥", bx - 14, by + 8);
  }
  drawPitch(false);

  window.handleGoalCrash = () => {
    const btn = document.getElementById("gc-btn");
    const multEl = document.getElementById("gc-mult");
    const statusEl = document.getElementById("gc-status");

    if (!flying) {
      if (!RoyalEngine.placeBet(currentBet)) return;
      flying = true;
      mult = 1.00;
      playTone(600, 0.08, "triangle");

      const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.45, maxMult: 5.0 });
      crashPoint = outcome.isWin ? Math.max(1.55, outcome.multiplier + 0.35) : +(1.02 + Math.random() * 0.22).toFixed(2);

      btn.className = "flex-1 bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = `CASH OUT ₹${currentBet}`;
      statusEl.innerText = "Ball curving toward top net...";

      gcTimer = b4TrackTimer(setInterval(() => {
        if (!flying) {
          clearInterval(gcTimer);
          return;
        }
        mult = +(mult + (mult < 2 ? 0.03 : 0.06)).toFixed(2);
        multEl.innerText = `${mult.toFixed(2)}x`;
        btn.innerText = `CASH OUT ₹${(currentBet * mult).toFixed(1)}`;
        drawPitch(false);

        if (mult >= crashPoint) {
          flying = false;
          clearInterval(gcTimer);
          multEl.innerText = `${crashPoint.toFixed(2)}x`;
          statusEl.innerText = "OFFSIDE WHISTLE! Round ended!";
          drawPitch(true);
          playTone(140, 0.25, "sawtooth");
          btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
          btn.innerText = "KICK BALL ⚽";
        }
      }, 75));
    } else {
      flying = false;
      clearInterval(gcTimer);
      const win = +(currentBet * mult).toFixed(2);
      RoyalEngine.creditWin(win, "Goal Crash X", mult >= 2.0);
      b4CoinBurst(16);
      statusEl.innerText = `GOAL CASHED +₹${win} (${mult.toFixed(2)}x)!`;
      btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = "KICK BALL ⚽";
    }
  };
}