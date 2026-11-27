// ROYAL66 BATCH-5: 10 More High-Feature Games (Dragon Boat, UFO Crash, Speed Boat, Ninja Slice, Bingo 75 Blitz, Card War VIP, Red Dog Spread, Domino Duel, Gates of Anubis, Pirate Treasure)
const _prevMountBatch4 = window.mountRoyalGame;

window.mountRoyalGame = function (gameId) {
  if (typeof cleanupRoyalGame === "function") cleanupRoyalGame();
  const container = document.getElementById("stage-game-canvas");
  if (!container) return;

  if (gameId === "dragonboat") renderDragonBoat(container);
  else if (gameId === "ufocrash") renderUfoCrash(container);
  else if (gameId === "speedboat") renderSpeedBoat(container);
  else if (gameId === "ninjaslice") renderNinjaSlice(container);
  else if (gameId === "bingoblitz") renderBingoBlitz(container);
  else if (gameId === "cardwar") renderCardWar(container);
  else if (gameId === "reddog") renderRedDog(container);
  else if (gameId === "dominoduel") renderDominoDuel(container);
  else if (gameId === "anubisgate") renderAnubisGate(container);
  else if (gameId === "piratechest") renderPirateChest(container);
  else if (typeof _prevMountBatch4 === "function") _prevMountBatch4(gameId);
};

function drawSafeRoundRect(ctx, x, y, w, h, r) {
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

function safeTrackTimer(id) {
  return typeof registerTimer === "function" ? registerTimer(id) : id;
}

function safeCoinBurst(count) {
  if (typeof spawnCoinBurst === "function") spawnCoinBurst(count);
}

// ==================== 54. DRAGON BOAT CRASH ====================
function renderDragonBoat(el) {
  let rowing = false;
  let mult = 1.00;
  let crashPoint = 1.85;
  let wavePhase = 0;
  let boatTimer = null;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="h-52 rounded-2xl bg-[#041d29] border-2 border-amber-400/70 relative overflow-hidden shadow-2xl">
        <canvas id="db-canvas" width="380" height="208" class="w-full h-full block"></canvas>
        <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div id="db-mult" class="text-4xl font-black gold-text drop-shadow">1.00x</div>
          <p id="db-status" class="text-[11px] font-bold text-amber-200 mt-1">Cash Out before the River Whirlpool!</p>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button id="db-btn" onclick="handleDragonBoat()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow active:scale-95">ROW BOAT 🐉</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("db-canvas");
  const ctx = canvas.getContext("2d");

  function drawRiver(swallowed) {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#1c080a");
    sky.addColorStop(0.65, "#083344");
    sky.addColorStop(1, "#0284c7");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    if (rowing) wavePhase += 0.25;
    ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = H - 36 + Math.sin(x * 0.04 + wavePhase) * 6;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    const prog = Math.min(1, (mult - 1) / 3.4);
    const bx = 36 + prog * (W - 105);
    const by = H - 40 - Math.pow(prog, 0.78) * (H - 85) + Math.sin(wavePhase * 1.5) * 4;

    ctx.strokeStyle = swallowed ? "#f43f5e" : "#facc15";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(24, H - 30);
    ctx.quadraticCurveTo(bx * 0.5, H - 30, bx, by);
    ctx.stroke();

    ctx.font = "32px Arial";
    ctx.fillText(swallowed ? "🌀💥" : "🐉🚣", bx - 16, by + 8);
  }
  drawRiver(false);

  window.handleDragonBoat = () => {
    const btn = document.getElementById("db-btn");
    const multEl = document.getElementById("db-mult");
    const statusEl = document.getElementById("db-status");

    if (!rowing) {
      if (!RoyalEngine.placeBet(currentBet)) return;
      rowing = true;
      mult = 1.00;
      playTone(540, 0.08, "triangle");

      const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.45, maxMult: 5.0 });
      crashPoint = outcome.isWin ? Math.max(1.55, outcome.multiplier + 0.35) : +(1.02 + Math.random() * 0.22).toFixed(2);

      btn.className = "flex-1 bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = `CASH OUT ₹${currentBet}`;
      statusEl.innerText = "Drums beating! Boat accelerating...";

      boatTimer = safeTrackTimer(setInterval(() => {
        if (!rowing) {
          clearInterval(boatTimer);
          return;
        }
        mult = +(mult + (mult < 2 ? 0.03 : 0.06)).toFixed(2);
        multEl.innerText = `${mult.toFixed(2)}x`;
        btn.innerText = `CASH OUT ₹${(currentBet * mult).toFixed(1)}`;
        drawRiver(false);

        if (mult >= crashPoint) {
          rowing = false;
          clearInterval(boatTimer);
          multEl.innerText = `${crashPoint.toFixed(2)}x`;
          statusEl.innerText = "WHIRLPOOL HIT! Boat sank!";
          drawRiver(true);
          playTone(135, 0.25, "sawtooth");
          btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
          btn.innerText = "ROW BOAT 🐉";
        }
      }, 75));
    } else {
      rowing = false;
      clearInterval(boatTimer);
      const win = +(currentBet * mult).toFixed(2);
      RoyalEngine.creditWin(win, "Dragon Boat", mult >= 2.0);
      safeCoinBurst(16);
      statusEl.innerText = `DOCKED SAFE +₹${win} (${mult.toFixed(2)}x)!`;
      btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = "ROW BOAT 🐉";
    }
  };
}

// ==================== 55. UFO ALIEN CRASH ====================
function renderUfoCrash(el) {
  let flying = false;
  let mult = 1.00;
  let crashPoint = 1.90;
  let ufoTimer = null;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="h-52 rounded-2xl bg-[#070514] border-2 border-purple-400/70 relative overflow-hidden shadow-2xl">
        <canvas id="ufo-canvas" width="380" height="208" class="w-full h-full block"></canvas>
        <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div id="ufo-mult" class="text-4xl font-black text-emerald-300 drop-shadow">1.00x</div>
          <p id="ufo-status" class="text-[11px] font-bold text-purple-200 mt-1">Beam up multipliers before Hyper-Jump!</p>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button id="ufo-btn" onclick="handleUfoCrash()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow active:scale-95">LAUNCH UFO 🛸</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("ufo-canvas");
  const ctx = canvas.getContext("2d");

  function drawUfoSky(warped) {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = "#09061a";
    ctx.fillRect(0, 0, W, H);

    const prog = Math.min(1, (mult - 1) / 3.4);
    const ux = 45 + prog * (W - 105);
    const uy = H - 42 - Math.pow(prog, 0.8) * (H - 85);

    if (flying && !warped) {
      ctx.fillStyle = "rgba(52, 211, 153, 0.22)";
      ctx.beginPath();
      ctx.moveTo(ux - 6, uy + 10);
      ctx.lineTo(ux - 26, H);
      ctx.lineTo(ux + 26, H);
      ctx.lineTo(ux + 6, uy + 10);
      ctx.closePath();
      ctx.fill();
    }

    ctx.strokeStyle = warped ? "#f43f5e" : "#34d399";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(25, H - 25);
    ctx.quadraticCurveTo(ux * 0.5, H - 25, ux, uy);
    ctx.stroke();

    ctx.font = "32px Arial";
    ctx.fillText(warped ? "💫💥" : "🛸", ux - 16, uy + 8);
  }
  drawUfoSky(false);

  window.handleUfoCrash = () => {
    const btn = document.getElementById("ufo-btn");
    const multEl = document.getElementById("ufo-mult");
    const statusEl = document.getElementById("ufo-status");

    if (!flying) {
      if (!RoyalEngine.placeBet(currentBet)) return;
      flying = true;
      mult = 1.00;
      playTone(660, 0.09, "sine");

      const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.45, maxMult: 5.0 });
      crashPoint = outcome.isWin ? Math.max(1.55, outcome.multiplier + 0.35) : +(1.02 + Math.random() * 0.22).toFixed(2);

      btn.className = "flex-1 bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = `CASH OUT ₹${currentBet}`;
      statusEl.innerText = "UFO hovering into deep orbit...";

      ufoTimer = safeTrackTimer(setInterval(() => {
        if (!flying) {
          clearInterval(ufoTimer);
          return;
        }
        mult = +(mult + (mult < 2 ? 0.032 : 0.062)).toFixed(2);
        multEl.innerText = `${mult.toFixed(2)}x`;
        btn.innerText = `CASH OUT ₹${(currentBet * mult).toFixed(1)}`;
        drawUfoSky(false);

        if (mult >= crashPoint) {
          flying = false;
          clearInterval(ufoTimer);
          multEl.innerText = `${crashPoint.toFixed(2)}x`;
          statusEl.innerText = "HYPER-JUMPED AWAY!";
          drawUfoSky(true);
          playTone(140, 0.25, "sawtooth");
          btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
          btn.innerText = "LAUNCH UFO 🛸";
        }
      }, 75));
    } else {
      flying = false;
      clearInterval(ufoTimer);
      const win = +(currentBet * mult).toFixed(2);
      RoyalEngine.creditWin(win, "UFO Crash", mult >= 2.0);
      safeCoinBurst(16);
      statusEl.innerText = `BEAMED OUT +₹${win} (${mult.toFixed(2)}x)!`;
      btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = "LAUNCH UFO 🛸";
    }
  };
}

// ==================== 56. SPEED BOAT NITRO ====================
function renderSpeedBoat(el) {
  let racing = false;
  let mult = 1.00;
  let crashPoint = 1.85;
  let sbTimer = null;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="h-52 rounded-2xl bg-[#041e30] border-2 border-sky-400/70 relative overflow-hidden shadow-2xl">
        <canvas id="sbx-canvas" width="380" height="208" class="w-full h-full block"></canvas>
        <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div id="sbx-mult" class="text-4xl font-black gold-text drop-shadow">1.00x</div>
          <p id="sbx-status" class="text-[11px] font-bold text-sky-200 mt-1">Cash Out before hitting the Coral Reef!</p>
        </div>
      </div>

      ${renderBetBarHTML(
        `<button id="sbx-btn" onclick="handleSpeedBoat()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow active:scale-95">FULL THROTTLE 🚤</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("sbx-canvas");
  const ctx = canvas.getContext("2d");

  function drawOcean(crashed) {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#0c4a6e");
    grad.addColorStop(1, "#0369a1");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const prog = Math.min(1, (mult - 1) / 3.4);
    const bx = 38 + prog * (W - 105);
    const by = H - 35 - Math.pow(prog, 0.8) * (H - 78);

    ctx.strokeStyle = crashed ? "#f43f5e" : "#ffffff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(20, H - 25);
    ctx.quadraticCurveTo(bx * 0.5, H - 25, bx, by);
    ctx.stroke();

    ctx.font = "32px Arial";
    ctx.fillText(crashed ? "🪨💥" : "🚤💨", bx - 16, by + 8);
  }
  drawOcean(false);

  window.handleSpeedBoat = () => {
    const btn = document.getElementById("sbx-btn");
    const multEl = document.getElementById("sbx-mult");
    const statusEl = document.getElementById("sbx-status");

    if (!racing) {
      if (!RoyalEngine.placeBet(currentBet)) return;
      racing = true;
      mult = 1.00;
      playTone(480, 0.08, "sawtooth");

      const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.45, maxMult: 5.0 });
      crashPoint = outcome.isWin ? Math.max(1.55, outcome.multiplier + 0.35) : +(1.02 + Math.random() * 0.22).toFixed(2);

      btn.className = "flex-1 bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = `CASH OUT ₹${currentBet}`;
      statusEl.innerText = "Speeding across open ocean...";

      sbTimer = safeTrackTimer(setInterval(() => {
        if (!racing) {
          clearInterval(sbTimer);
          return;
        }
        mult = +(mult + (mult < 2 ? 0.032 : 0.062)).toFixed(2);
        multEl.innerText = `${mult.toFixed(2)}x`;
        btn.innerText = `CASH OUT ₹${(currentBet * mult).toFixed(1)}`;
        drawOcean(false);

        if (mult >= crashPoint) {
          racing = false;
          clearInterval(sbTimer);
          multEl.innerText = `${crashPoint.toFixed(2)}x`;
          statusEl.innerText = "REEF COLLISION! Boat wrecked!";
          drawOcean(true);
          playTone(135, 0.25, "sawtooth");
          btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
          btn.innerText = "FULL THROTTLE 🚤";
        }
      }, 75));
    } else {
      racing = false;
      clearInterval(sbTimer);
      const win = +(currentBet * mult).toFixed(2);
      RoyalEngine.creditWin(win, "Speed Boat X", mult >= 2.0);
      safeCoinBurst(16);
      statusEl.innerText = `HARBOR CASHED +₹${win} (${mult.toFixed(2)}x)!`;
      btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = "FULL THROTTLE 🚤";
    }
  };
}

// ==================== 57. NINJA SHURIKEN SLICE ====================
function renderNinjaSlice(el) {
  const STREAK_MULTS = [1.4, 2.1, 3.2, 5.0, 8.5, 15.0];
  let active = false;
  let items = [];
  let slicesDone = 0;
  let safeSlicesAllowed = 0;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-[#11091c] border-2 border-amber-400 p-2 cabinet-glow space-y-1.5">
        <div class="flex justify-between items-center text-[10px] font-black px-1">
          <span class="text-rose-400">🥷 NINJA SHURIKEN SLICE</span>
          <span id="ns-mult-tag" class="bg-amber-400 text-black px-2 py-0.5 rounded-full">1.00x</span>
        </div>

        <canvas id="ninja-canvas" width="360" height="205" class="w-full h-48 rounded-xl bg-gradient-to-b from-[#1e1b4b] to-[#090514] border border-rose-500/40 block cursor-pointer"></canvas>

        <p id="ns-status" class="text-center text-xs font-extrabold text-amber-300">Tap START, then tap flying Gold Ingots &amp; dodge Bombs!</p>
      </div>

      ${renderBetBarHTML(
        `<div class="flex gap-1.5 flex-1">
          <button id="ns-start-btn" onclick="startNinjaRound()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow">START 🥷</button>
          <button id="ns-cash-btn" onclick="cashOutNinja()" class="hidden bg-emerald-500 text-slate-950 font-black px-3 py-2.5 rounded-xl text-xs shadow">CASH ₹0</button>
        </div>`
      )}
    </div>
  `;

  const canvas = document.getElementById("ninja-canvas");
  const ctx = canvas.getContext("2d");

  function spawnTarget() {
    const isGold = Math.random() < 0.72;
    items.push({
      x: 50 + Math.random() * 260,
      y: canvas.height + 15,
      vx: (Math.random() - 0.5) * 2.2,
      vy: -(6.5 + Math.random() * 2.2),
      icon: isGold ? (Math.random() < 0.5 ? "🪙" : "💎") : "💣",
      sliced: false
    });
  }

  function handleSliceAt(cx, cy) {
    if (!active) return;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (!it.sliced && Math.hypot(cx - it.x, cy - it.y) < 34) {
        it.sliced = true;
        if (slicesDone < safeSlicesAllowed) {
          it.icon = "✨";
          const m = STREAK_MULTS[slicesDone];
          slicesDone++;
          const winVal = (currentBet * m).toFixed(1);
          playTone(720 + slicesDone * 90, 0.07, "triangle");
          document.getElementById("ns-mult-tag").innerText = `${m}x`;
          document.getElementById("ns-status").innerText = `SLICED! Cash Out ₹${winVal} or slice more!`;
          const cBtn = document.getElementById("ns-cash-btn");
          cBtn.classList.remove("hidden");
          cBtn.innerText = `CASH ₹${winVal}`;
          if (slicesDone >= STREAK_MULTS.length) cashOutNinja();
        } else {
          active = false;
          it.icon = "💥";
          playTone(130, 0.28, "sawtooth");
          document.getElementById("ns-status").innerText = "💣 BOMB SLICED! Streak lost!";
          document.getElementById("ns-cash-btn").classList.add("hidden");
        }
        break;
      }
    }
  }

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    handleSliceAt(
      ((e.clientX - rect.left) / rect.width) * canvas.width,
      ((e.clientY - rect.top) / rect.height) * canvas.height
    );
  });

  function drawNinjaFrame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (active && items.length < 3 && Math.random() < 0.05) {
      spawnTarget();
    }

    items = items.filter(it => {
      it.vy += 0.16;
      it.x += it.vx;
      it.y += it.vy;

      ctx.font = "30px Arial";
      ctx.textAlign = "center";
      ctx.fillText(it.icon, it.x, it.y);
      return it.y < canvas.height + 35;
    });

    activeRafId = requestAnimationFrame(drawNinjaFrame);
  }
  activeRafId = requestAnimationFrame(drawNinjaFrame);

  window.startNinjaRound = () => {
    if (active) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    active = true;
    slicesDone = 0;
    items = [];
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.4, maxMult: 5.0 });
    safeSlicesAllowed = outcome.isWin ? Math.min(5, Math.floor(Math.random() * 3) + 1) : 0;

    spawnTarget();
    spawnTarget();
    document.getElementById("ns-mult-tag").innerText = "1.00x";
    document.getElementById("ns-status").innerText = "Tap flying Gold Ingots now!";
    document.getElementById("ns-cash-btn").classList.add("hidden");
  };

  window.cashOutNinja = () => {
    if (!active || slicesDone === 0) return;
    active = false;
    const m = STREAK_MULTS[slicesDone - 1];
    const win = +(currentBet * m).toFixed(2);
    RoyalEngine.creditWin(win, "Ninja Slice", m >= 3.2);
    safeCoinBurst(16);
    document.getElementById("ns-status").innerText = `🥷 DOJO WIN +₹${win}!`;
    document.getElementById("ns-cash-btn").classList.add("hidden");
  };
}

// ==================== 58. BINGO 75 BLITZ ====================
function renderBingoBlitz(el) {
  let cardNums = [];
  let matchedIdx = [12];
  let spinning = false;

  function generateCard() {
    const pool = Array.from({ length: 75 }, (_, i) => i + 1).sort(() => Math.random() - 0.5);
    cardNums = pool.slice(0, 25);
    cardNums[12] = "★";
    matchedIdx = [12];
  }
  generateCard();

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#4c1d95] to-[#1e093b] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <div class="flex justify-between items-center text-xs font-black">
          <span class="text-amber-300">🎱 BINGO 75 BLITZ</span>
          <button onclick="newBingoCard()" class="bg-amber-400 text-black text-[10px] px-2 py-0.5 rounded-lg">🔄 NEW CARD</button>
        </div>

        <div id="bg-grid" class="grid grid-cols-5 gap-1.5 bg-black/50 p-2 rounded-xl border border-amber-400/35"></div>

        <p id="bg-status" class="text-center text-xs font-extrabold text-amber-300">Complete any 5-in-a-row Bingo Line for 3.5X!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="playBingoBlitz()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">PLAY BINGO 🎱</button>`
      )}
    </div>
  `;

  function drawBingoCard() {
    document.getElementById("bg-grid").innerHTML = cardNums.map((n, idx) => {
      const hit = matchedIdx.includes(idx);
      return `
        <div class="h-10 rounded-lg ${hit ? 'bg-amber-400 text-[#240406] font-black border-white reel-pop' : 'bg-purple-950/80 text-amber-100 border-purple-400/30 font-bold'} border flex items-center justify-center text-xs">
          ${n}
        </div>
      `;
    }).join("");
  }
  drawBingoCard();

  window.newBingoCard = () => {
    if (spinning) return;
    generateCard();
    drawBingoCard();
    playTone(600, 0.04, "sine");
  };

  window.playBingoBlitz = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    playTone(580, 0.07, "triangle");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 3.5, maxMult: 3.5 });

    if (outcome.isWin) {
      matchedIdx = [2, 7, 10, 11, 12, 13, 14, 19, 22];
      drawBingoCard();
      const win = +(currentBet * 3.5).toFixed(2);
      RoyalEngine.creditWin(win, "Bingo 75 Blitz", true);
      safeCoinBurst(18);
      document.getElementById("bg-status").innerText = `🎉 BINGO LINE COMPLETED! Won +₹${win}!`;
    } else {
      matchedIdx = [1, 6, 12, 18, 21];
      drawBingoCard();
      document.getElementById("bg-status").innerText = "4/5 spots hit — 1 short of Bingo! Play again.";
    }
    spinning = false;
  };
}

// ==================== 59. CARD WAR VIP ====================
function renderCardWar(el) {
  const RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
  const SUITS = ["♠", "♥", "♦", "♣"];
  let dealing = false;

  el.innerHTML = `
    <div class="space-y-2.5 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#7f1d1d] to-[#1f0407] border-2 border-amber-400 p-3 cabinet-glow space-y-2.5 text-center">
        <div class="text-xs font-black gold-text uppercase">⚔️ CASINO CARD WAR VIP (2.00x)</div>

        <div class="grid grid-cols-3 items-center gap-2 py-3 bg-black/50 rounded-xl border border-amber-400/30 px-3">
          <div>
            <p class="text-[10px] font-black text-rose-300 mb-1">COMMANDER</p>
            <div id="cw-dealer-card" class="w-16 h-24 mx-auto rounded-xl bg-rose-950 border-2 border-amber-400/50 flex items-center justify-center text-2xl">🂠</div>
          </div>
          <div class="text-xl font-black gold-text">VS</div>
          <div>
            <p class="text-[10px] font-black text-sky-300 mb-1">YOUR CARD</p>
            <div id="cw-player-card" class="w-16 h-24 mx-auto rounded-xl bg-sky-950 border-2 border-amber-400/50 flex items-center justify-center text-2xl">🂠</div>
          </div>
        </div>

        <p id="cw-status" class="text-xs font-extrabold text-amber-300">Higher card wins instant 2.00x payout!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="dealCardWar()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">BATTLE ⚔️</button>`
      )}
    </div>
  `;

  function showWarCard(id, rIdx, suit) {
    const red = suit === "♥" || suit === "♦";
    const c = document.getElementById(id);
    c.className = `w-16 h-24 mx-auto rounded-xl bg-white border-2 border-amber-400 flex flex-col items-center justify-center text-2xl font-black reel-pop ${red ? 'text-rose-600' : 'text-slate-900'}`;
    c.innerHTML = `<span>${RANKS[rIdx]}</span><span>${suit}</span>`;
  }

  window.dealCardWar = () => {
    if (dealing) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    dealing = true;
    playTone(580, 0.06, "triangle");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 2.0, maxMult: 2.0 });

    let pIdx, dIdx;
    if (outcome.isWin) {
      pIdx = 7 + Math.floor(Math.random() * 6);
      dIdx = Math.floor(Math.random() * pIdx);
    } else {
      dIdx = 7 + Math.floor(Math.random() * 6);
      pIdx = Math.floor(Math.random() * dIdx);
    }

    showWarCard("cw-dealer-card", dIdx, SUITS[Math.floor(Math.random() * 4)]);
    showWarCard("cw-player-card", pIdx, SUITS[Math.floor(Math.random() * 4)]);

    if (pIdx > dIdx) {
      const win = +(currentBet * 2.0).toFixed(2);
      RoyalEngine.creditWin(win, "Card War VIP", false);
      safeCoinBurst(16);
      document.getElementById("cw-status").innerText = `🏆 ${RANKS[pIdx]} BEATS ${RANKS[dIdx]}! Won +₹${win}!`;
    } else {
      playTone(145, 0.22, "sawtooth");
      document.getElementById("cw-status").innerText = `Commander's ${RANKS[dIdx]} beat your ${RANKS[pIdx]}!`;
    }
    dealing = false;
  };
}

// ==================== 60. RED DOG SPREAD ====================
function renderRedDog(el) {
  const RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
  let stage = "DEAL";
  let leftIdx = 1;
  let rightIdx = 11;
  let currentMult = 2.0;

  el.innerHTML = `
    <div class="space-y-2.5 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#78350f] to-[#271003] border-2 border-amber-400 p-3 cabinet-glow space-y-2.5 text-center">
        <div class="flex justify-between items-center text-xs font-black">
          <span class="text-amber-300">🐕 RED DOG SPREAD</span>
          <span id="rdg-mult-pill" class="bg-amber-400 text-black px-2 py-0.5 rounded-full text-[10px]">PAYS 2.00x</span>
        </div>

        <div class="grid grid-cols-3 gap-2 py-2 bg-black/50 rounded-xl border border-amber-400/30 px-2">
          <div id="rdg-c1" class="w-16 h-24 mx-auto rounded-xl bg-white border-2 border-amber-400 flex flex-col items-center justify-center text-xl font-black text-slate-900"><span>3</span><span>♠</span></div>
          <div id="rdg-cmid" class="w-16 h-24 mx-auto rounded-xl bg-amber-950 border-2 border-dashed border-amber-300 flex items-center justify-center text-2xl font-black text-amber-300">?</div>
          <div id="rdg-c2" class="w-16 h-24 mx-auto rounded-xl bg-white border-2 border-amber-400 flex flex-col items-center justify-center text-xl font-black text-rose-600"><span>K</span><span>♥</span></div>
        </div>

        <p id="rdg-status" class="text-xs font-extrabold text-amber-300">Tap DEAL POSTS, then draw middle card between them!</p>
      </div>

      ${renderBetBarHTML(
        `<button id="rdg-btn" onclick="handleRedDog()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">DEAL POSTS</button>`
      )}
    </div>
  `;

  window.handleRedDog = () => {
    const btn = document.getElementById("rdg-btn");
    if (stage === "DEAL") {
      if (!RoyalEngine.placeBet(currentBet)) return;
      stage = "DRAW";
      leftIdx = Math.floor(Math.random() * 4);
      rightIdx = 8 + Math.floor(Math.random() * 5);
      const spread = rightIdx - leftIdx - 1;
      currentMult = spread <= 3 ? 5.0 : (spread <= 6 ? 3.0 : 2.0);

      document.getElementById("rdg-c1").innerHTML = `<span>${RANKS[leftIdx]}</span><span>♠</span>`;
      document.getElementById("rdg-c2").innerHTML = `<span>${RANKS[rightIdx]}</span><span>♥</span>`;
      const mid = document.getElementById("rdg-cmid");
      mid.className = "w-16 h-24 mx-auto rounded-xl bg-amber-950 border-2 border-dashed border-amber-300 flex items-center justify-center text-2xl font-black text-amber-300";
      mid.innerText = "?";

      document.getElementById("rdg-mult-pill").innerText = `PAYS ${currentMult.toFixed(2)}x`;
      document.getElementById("rdg-status").innerText = `Spread is ${spread} cards! Tap DRAW MIDDLE!`;
      btn.innerText = "DRAW MIDDLE";
      playTone(540, 0.06, "triangle");
    } else {
      stage = "DEAL";
      const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: currentMult, maxMult: currentMult });
      const mid = document.getElementById("rdg-cmid");

      if (outcome.isWin) {
        const midIdx = leftIdx + 1 + Math.floor(Math.random() * (rightIdx - leftIdx - 1));
        mid.className = "w-16 h-24 mx-auto rounded-xl bg-white border-2 border-emerald-400 flex flex-col items-center justify-center text-xl font-black text-emerald-700 reel-pop";
        mid.innerHTML = `<span>${RANKS[midIdx]}</span><span>♦</span>`;

        const win = +(currentBet * currentMult).toFixed(2);
        RoyalEngine.creditWin(win, "Red Dog Spread", currentMult >= 3);
        safeCoinBurst(16);
        document.getElementById("rdg-status").innerText = `🎯 ${RANKS[midIdx]} LANDED IN BETWEEN! Won +₹${win}!`;
      } else {
        const missIdx = rightIdx;
        mid.className = "w-16 h-24 mx-auto rounded-xl bg-white border-2 border-rose-500 flex flex-col items-center justify-center text-xl font-black text-rose-600 reel-pop";
        mid.innerHTML = `<span>${RANKS[missIdx]}</span><span>♣</span>`;
        playTone(145, 0.22, "sawtooth");
        document.getElementById("rdg-status").innerText = `Landed on ${RANKS[missIdx]} (Outside spread)!`;
      }
      btn.innerText = "DEAL POSTS";
    }
  };
}

// ==================== 61. DOMINO GAPLE DUEL ====================
function renderDominoDuel(el) {
  let pTop = 6, pBot = 6;
  let bTop = 4, bBot = 3;
  let playing = false;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#064e3b] to-[#022c22] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2 text-center">
        <div class="text-xs font-black gold-text uppercase">🁣 DOMINO GAPLE SHOWDOWN (1.95x)</div>

        <canvas id="dom-canvas" width="360" height="175" class="w-full h-44 rounded-xl bg-[#041f18] border border-amber-400/35 block"></canvas>

        <p id="dm-status" class="text-xs font-extrabold text-amber-300">Higher Domino pip count wins 1.95x!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="playDominoDuel()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">PLAY TILE 🁣</button>`
      )}
    </div>
  `;

  const canvas = document.getElementById("dom-canvas");
  const ctx = canvas.getContext("2d");

  function drawDominoTile(cx, cy, topVal, botVal, label, color) {
    ctx.fillStyle = color;
    ctx.font = "900 11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, cx, cy - 62);

    ctx.fillStyle = "#fffbeb";
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2.5;
    drawSafeRoundRect(ctx, cx - 26, cy - 52, 52, 104, 8);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(cx - 20, cy);
    ctx.lineTo(cx + 20, cy);
    ctx.stroke();

    ctx.fillStyle = "#1e1b4b";
    ctx.font = "900 22px sans-serif";
    ctx.fillText(String(topVal), cx, cy - 18);
    ctx.fillText(String(botVal), cx, cy + 34);
  }

  function renderDominoBoard() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawDominoTile(115, 96, pTop, pBot, `YOU (${pTop + pBot})`, "#38bdf8");
    drawDominoTile(245, 96, bTop, bBot, `RIVAL (${bTop + bBot})`, "#fb7185");

    ctx.fillStyle = "#facc15";
    ctx.font = "900 16px sans-serif";
    ctx.fillText("VS", 180, 98);
  }
  renderDominoBoard();

  window.playDominoDuel = () => {
    if (playing) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    playing = true;
    playTone(580, 0.06, "triangle");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.95, maxMult: 1.95 });

    if (outcome.isWin) {
      pTop = 6; pBot = 5 + Math.floor(Math.random() * 2);
      bTop = 3; bBot = 2 + Math.floor(Math.random() * 3);
      renderDominoBoard();
      const win = +(currentBet * 1.95).toFixed(2);
      RoyalEngine.creditWin(win, "Domino Duel", false);
      safeCoinBurst(16);
      document.getElementById("dm-status").innerText = `🏆 ${pTop + pBot} BEATS ${bTop + bBot}! Won +₹${win}!`;
    } else {
      pTop = 2; pBot = 3;
      bTop = 6; bBot = 5;
      renderDominoBoard();
      playTone(145, 0.22, "sawtooth");
      document.getElementById("dm-status").innerText = `Rival's ${bTop + bBot} beat your ${pTop + pBot}!`;
    }
    playing = false;
  };
}

// ==================== 62. GATES OF ANUBIS ====================
function renderAnubisGate(el) {
  const ICONS = ["🐺", "🪲", "👁️", "🏺", "👑", "💎"];
  let grid = Array(20).fill(0).map((_, i) => ICONS[i % ICONS.length]);
  let spinning = false;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#78350f] via-[#290d05] to-[#140402] border-2 border-amber-400 p-2.5 cabinet-glow space-y-2">
        <div class="flex justify-between items-center text-xs font-black">
          <span class="text-amber-300">🐺 GATES OF ANUBIS</span>
          <span id="an-orb" class="bg-amber-400 text-black px-2 py-0.5 rounded-full text-[10px]">SCARAB 500X</span>
        </div>

        <div id="an-grid" class="grid grid-cols-5 gap-1.5 bg-black/50 p-2 rounded-xl border border-amber-400/35">
          ${grid.map(ic => `<div class="h-11 rounded-lg bg-amber-950/70 border border-amber-500/25 flex items-center justify-center text-xl">${ic}</div>`).join("")}
        </div>

        <p id="an-status" class="text-center text-xs font-extrabold text-amber-300">Golden Scarab Orbs multiply temple treasures!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinAnubisGate()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">SPIN 🐺</button>`
      )}
    </div>
  `;

  window.spinAnubisGate = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    playTone(540, 0.07, "sawtooth");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 6.0 });
    grid = Array(20).fill(0).map(() => ICONS[Math.floor(Math.random() * ICONS.length)]);

    if (outcome.isWin) {
      grid[6] = "🪲"; grid[7] = "🐺"; grid[8] = "🪲";
      document.getElementById("an-orb").innerText = `🪲 ${outcome.multiplier}X HIT!`;
      RoyalEngine.creditWin(outcome.winAmount, "Gates of Anubis", outcome.multiplier >= 2.2);
      safeCoinBurst(18);
      document.getElementById("an-status").innerText = `ANUBIS BLESSING +₹${outcome.winAmount}!`;
    } else {
      document.getElementById("an-orb").innerText = "SCARAB 500X";
      document.getElementById("an-status").innerText = "Spin again to awaken Anubis!";
    }

    document.getElementById("an-grid").innerHTML = grid.map(ic => `
      <div class="h-11 rounded-lg ${ic === '🪲' && outcome.isWin ? 'bg-amber-400/40 border-amber-300' : 'bg-amber-950/70 border-amber-500/25'} border flex items-center justify-center text-xl reel-pop">${ic}</div>
    `).join("");
    spinning = false;
  };
}

// ==================== 63. PIRATE TREASURE CHEST ====================
function renderPirateChest(el) {
  const ICONS = ["🏴‍☠️", "🧭", "💣", "🪙", "👑", "🦜"];
  let grid = Array(15).fill(0).map((_, i) => ICONS[i % ICONS.length]);
  let spinning = false;

  el.innerHTML = `
    <div class="space-y-2 my-auto">
      <div class="rounded-2xl bg-gradient-to-b from-[#1e3a8a] to-[#090d16] border-2 border-amber-400 p-3 cabinet-glow space-y-2">
        <div class="flex justify-between items-center text-xs font-black">
          <span class="text-amber-300">🏴‍☠️ PIRATE TREASURE</span>
          <span class="text-sky-300 text-[10px]">CANNON WILDS</span>
        </div>

        <div id="pt-grid" class="grid grid-cols-5 gap-1.5 bg-black/50 p-2 rounded-xl border border-sky-400/35">
          ${grid.map(ic => `<div class="h-12 rounded-lg bg-slate-900 border border-amber-400/30 flex items-center justify-center text-2xl">${ic}</div>`).join("")}
        </div>

        <p id="pt-status" class="text-center text-xs font-extrabold text-amber-300">Match Captain's Compasses to unlock Gold Chests!</p>
      </div>

      ${renderBetBarHTML(
        `<button onclick="spinPirateTreasure()" class="gold-gradient text-[#240406] font-black px-6 py-2.5 rounded-xl text-xs shadow active:scale-95">PLUNDER 🏴‍☠️</button>`
      )}
    </div>
  `;

  window.spinPirateTreasure = () => {
    if (spinning) return;
    if (!RoyalEngine.placeBet(currentBet)) return;
    spinning = true;
    playTone(460, 0.07, "triangle");
    const outcome = RoyalEngine.decideOutcome(currentBet, { minMult: 1.5, maxMult: 5.0 });
    grid = Array(15).fill(0).map(() => ICONS[Math.floor(Math.random() * ICONS.length)]);

    if (outcome.isWin) {
      grid[5] = "🧭"; grid[6] = "🏴‍☠️"; grid[7] = "🧭";
      RoyalEngine.creditWin(outcome.winAmount, "Pirate Treasure", outcome.multiplier >= 2.2);
      safeCoinBurst(16);
      document.getElementById("pt-status").innerText = `TREASURE LOOTED +₹${outcome.winAmount}!`;
    } else {
      document.getElementById("pt-status").innerText = "Fire again for Captain's Chest!";
    }

    document.getElementById("pt-grid").innerHTML = grid.map((ic, idx) => `
      <div class="h-12 rounded-lg ${outcome.isWin && idx >= 5 && idx <= 7 ? 'bg-amber-400/40 border-amber-300' : 'bg-slate-900 border-amber-400/30'} border flex items-center justify-center text-2xl reel-pop">${ic}</div>
    `).join("");
    spinning = false;
  };
}