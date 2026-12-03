// ROYAL66 BATCH-1: 10 High-Feature Games (Full Polish & Advance Edition)
(function () {
  const _baseMountRoyalGame = window.mountRoyalGame;
  const _b1RafIds = new Set();

  function b1TrackTimer(id) {
    return typeof registerTimer === "function" ? registerTimer(id) : id;
  }

  function b1TrackRaf(fn) {
    let active = true;
    let id = null;
    const step = (ts) => {
      if (!active) return;
      fn(ts);
      if (active) {
        id = requestAnimationFrame(step);
        _b1RafIds.add(id);
      }
    };
    id = requestAnimationFrame(step);
    _b1RafIds.add(id);
    return () => {
      active = false;
      if (id !== null) {
        cancelAnimationFrame(id);
        _b1RafIds.delete(id);
      }
    };
  }

  function b1ClearAllRafs() {
    _b1RafIds.forEach((id) => cancelAnimationFrame(id));
    _b1RafIds.clear();
  }

  function b1CoinBurst(count = 16) {
    if (typeof spawnCoinBurst === "function") spawnCoinBurst(count);
  }

  function b1Tone(freq, dur, type = "sine", vol = 0.2) {
    if (typeof window.playTone === "function") window.playTone(freq, dur, type, vol);
  }

  function b1BetAmount() {
    if (typeof window.currentBet === "number" && window.currentBet > 0) return window.currentBet;
    const activeChip = document.querySelector("[data-bet-value].active, .bet-chip.active");
    if (activeChip) {
      const parsed = parseFloat(activeChip.getAttribute("data-bet-value"));
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
    return 10;
  }

  function b1RenderBetBar(actionHtml, extraTopHtml = "") {
    if (typeof window.renderBetBarHTML === "function") {
      return `
        ${extraTopHtml}
        ${window.renderBetBarHTML(actionHtml)}
      `;
    }
    return `
      ${extraTopHtml}
      <div class="bg-[#240406]/90 border border-amber-500/30 rounded-2xl p-2.5 flex items-center justify-between gap-2 shadow-lg">
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="window.__b1StepBet && window.__b1StepBet(-5)" class="w-8 h-8 rounded-lg bg-black/50 border border-amber-500/40 text-amber-300 font-black text-sm">-</button>
          <div class="px-2.5 py-1 rounded-lg bg-black/40 border border-amber-400/30 text-center min-w-[68px]">
            <span class="block text-[9px] text-amber-200/70 uppercase font-bold">Bet</span>
            <span id="b1-live-bet" class="text-xs font-black text-amber-400">₹${b1BetAmount()}</span>
          </div>
          <button type="button" onclick="window.__b1StepBet && window.__b1StepBet(5)" class="w-8 h-8 rounded-lg bg-black/50 border border-amber-500/40 text-amber-300 font-black text-sm">+</button>
        </div>
        ${actionHtml}
      </div>
    `;
  }

  window.__b1StepBet = function (delta) {
    const next = Math.max(5, Math.min(5000, b1BetAmount() + delta));
    window.currentBet = next;
    const lbl = document.getElementById("b1-live-bet");
    if (lbl) lbl.innerText = `₹${next}`;
    b1Tone(540, 0.04, "sine", 0.14);
  };

  function b1ConfigureHiDpiCanvas(canvas, cssWidth, cssHeight) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: cssWidth, h: cssHeight };
  }

  // Hook cleanup if present
  const _origCleanup = window.cleanupRoyalGame;
  window.cleanupRoyalGame = function () {
    b1ClearAllRafs();
    if (typeof _origCleanup === "function") _origCleanup();
  };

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

  // ==================== 14. CRICKET X ====================
  function renderCricketX(el) {
    let flying = false;
    let mult = 1.0;
    let crashPoint = 1.8;
    let activeBet = 10;
    let autoCashMult = 0;
    let ballTrail = [];
    let stopRaf = null;
    let lastTs = null;
    const history = ["2.40x", "1.18x", "8.65x", "1.92x", "4.10x"];

    el.innerHTML = `
      <div class="space-y-2 my-auto">
        <div class="flex items-center justify-between gap-2">
          <div id="cx-hist" class="flex gap-1.5 overflow-x-auto pb-0.5 flex-1">
            ${history.map(h => `<span class="bg-emerald-950 border border-emerald-400/40 text-emerald-300 text-[10px] font-black px-2 py-0.5 rounded-full shrink-0">${h}</span>`).join("")}
          </div>
          <select id="cx-auto" onchange="window.__cxSetAuto(this.value)" class="bg-black/60 border border-emerald-400/40 text-emerald-200 text-[10px] font-bold rounded-lg px-2 py-1">
            <option value="0">Auto: OFF</option>
            <option value="1.5">Auto: 1.50x</option>
            <option value="2.0">Auto: 2.00x</option>
            <option value="3.0">Auto: 3.00x</option>
          </select>
        </div>

        <div class="h-52 rounded-2xl bg-[#071921] border-2 border-emerald-400/70 relative overflow-hidden shadow-2xl">
          <canvas id="cx-canvas" class="block"></canvas>
          <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-3 text-center">
            <div id="cx-mult" class="text-4xl font-black gold-text drop-shadow">1.00x</div>
            <p id="cx-status" class="text-[11px] font-bold text-emerald-200 mt-1">Hit a Sixer &amp; Cash Out before Catch!</p>
          </div>
        </div>

        ${b1RenderBetBar(
          `<button id="cx-btn" onclick="handleCricketX()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow active:scale-95">HIT SIXER</button>`
        )}
      </div>
    `;

    const canvas = document.getElementById("cx-canvas");
    const { ctx, w: W, h: H } = b1ConfigureHiDpiCanvas(canvas, 366, 208);

    window.__cxSetAuto = (val) => {
      autoCashMult = parseFloat(val) || 0;
    };

    function drawStadium(crashed) {
      ctx.clearRect(0, 0, W, H);

      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#06142e");
      sky.addColorStop(0.72, "#0d3b2e");
      sky.addColorStop(1, "#15803d");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Stadium floodlight beams
      ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
      ctx.beginPath(); ctx.moveTo(28, 12); ctx.lineTo(145, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(W - 28, 12); ctx.lineTo(W, H); ctx.lineTo(W - 145, H); ctx.closePath(); ctx.fill();

      // Pitch & striker
      ctx.fillStyle = "#d97706";
      ctx.fillRect(16, H - 24, 92, 9);
      ctx.font = "26px Arial";
      ctx.fillText("🏏", 28, H - 25);

      const prog = Math.min(1, Math.max(0, (mult - 1) / 3.2));
      const bx = 54 + prog * (W - 102);
      const by = H - 36 - Math.pow(prog, 0.82) * (H - 76);

      if (flying) {
        ballTrail.push({ x: bx, y: by });
        if (ballTrail.length > 20) ballTrail.shift();
      }

      ballTrail.forEach((pt, i) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, (i / 20) * 6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 204, 21, ${(i / 24) * 0.85})`;
        ctx.fill();
      });

      ctx.font = "25px Arial";
      ctx.fillText(crashed ? "🧤💥" : "🔴", bx - 12, by + 8);
    }
    drawStadium(false);

    function finishCricketCashout() {
      flying = false;
      if (stopRaf) stopRaf();
      const win = +(activeBet * mult).toFixed(2);
      RoyalEngine.creditWin(win, "Cricket X", mult >= 2.0);
      b1CoinBurst(16);
      document.getElementById("cx-status").innerText = `SIXER CASHED +₹${win} (${mult.toFixed(2)}x)!`;
      const btn = document.getElementById("cx-btn");
      btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
      btn.innerText = "HIT SIXER";
    }

    window.handleCricketX = () => {
      const btn = document.getElementById("cx-btn");
      const multEl = document.getElementById("cx-mult");
      const statusEl = document.getElementById("cx-status");

      if (!flying) {
        const bet = b1BetAmount();
        if (!RoyalEngine.placeBet(bet)) return;
        activeBet = bet;
        flying = true;
        mult = 1.0;
        ballTrail = [];
        lastTs = null;
        b1Tone(580, 0.09, "triangle");

        const outcome = RoyalEngine.decideOutcome(activeBet, { minMult: 1.45, maxMult: 5.0 });
        crashPoint = outcome.isWin
          ? Math.max(1.55, outcome.multiplier + 0.35)
          : +(1.03 + Math.random() * 0.24).toFixed(2);

        btn.className = "flex-1 bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs shadow";
        btn.innerText = `CASH OUT ₹${activeBet.toFixed(1)}`;
        statusEl.innerText = "Ball soaring high!";

        stopRaf = b1TrackRaf((ts) => {
          if (!flying) return;
          if (lastTs === null) lastTs = ts;
          const dt = Math.min(ts - lastTs, 250);
          lastTs = ts;

          const rate = mult < 2.0 ? 0.00042 : 0.00085;
          mult = +(mult + dt * rate).toFixed(2);
          multEl.innerText = `${mult.toFixed(2)}x`;
          btn.innerText = `CASH OUT ₹${(activeBet * mult).toFixed(1)}`;
          drawStadium(false);

          if (autoCashMult > 0 && mult >= autoCashMult && mult < crashPoint) {
            mult = autoCashMult;
            multEl.innerText = `${mult.toFixed(2)}x`;
            finishCricketCashout();
            return;
          }

          if (mult >= crashPoint) {
            flying = false;
            if (stopRaf) stopRaf();
            multEl.innerText = `${crashPoint.toFixed(2)}x`;
            statusEl.innerText = "CAUGHT OUT! Fielder took it!";
            drawStadium(true);
            b1Tone(140, 0.25, "sawtooth");
            btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
            btn.innerText = "HIT SIXER";
            history.unshift(`${crashPoint.toFixed(2)}x`);
            const histEl = document.getElementById("cx-hist");
            if (histEl) {
              histEl.innerHTML = history.slice(0, 6).map(h => `<span class="bg-emerald-950 border border-emerald-400/40 text-emerald-300 text-[10px] font-black px-2 py-0.5 rounded-full shrink-0">${h}</span>`).join("");
            }
          }
        });
      } else {
        finishCricketCashout();
      }
    };
  }

  // ==================== 15. SPACEMAN JETX ====================
  function renderSpaceman(el) {
    let flying = false;
    let mult = 1.0;
    let crashPoint = 1.9;
    let activeStake = 10;
    let halfTaken = false;
    let stopRaf = null;
    let lastTs = null;
    const stars = Array.from({ length: 30 }, () => ({
      x: Math.random() * 366,
      y: Math.random() * 200,
      s: Math.random() * 2 + 1
    }));

    el.innerHTML = `
      <div class="space-y-2 my-auto">
        <div class="h-52 rounded-2xl bg-[#090518] border-2 border-purple-400/70 relative overflow-hidden shadow-2xl">
          <canvas id="sp-canvas" class="block"></canvas>
          <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-3 text-center">
            <div id="sp-mult" class="text-4xl font-black text-amber-300 drop-shadow">1.00x</div>
            <p id="sp-status" class="text-[11px] font-bold text-purple-200 mt-1">Use 50% Cashout to lock half profit!</p>
          </div>
        </div>

        ${b1RenderBetBar(
          `<div class="flex gap-1.5 flex-1">
            <button id="sp-main-btn" onclick="handleSpacemanMain()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow">LAUNCH</button>
            <button id="sp-half-btn" onclick="handleSpacemanHalf()" class="hidden bg-sky-500 text-slate-950 font-black px-2.5 py-2.5 rounded-xl text-[11px] shadow">50% CASH</button>
          </div>`
        )}
      </div>
    `;

    const canvas = document.getElementById("sp-canvas");
    const { ctx, w: W, h: H } = b1ConfigureHiDpiCanvas(canvas, 366, 208);

    function drawSpace(crashed, dt = 16) {
      ctx.clearRect(0, 0, W, H);

      stars.forEach((st) => {
        if (flying) st.x = (st.x - (dt * 0.09) + W) % W;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(st.x, st.y, st.s, st.s);
      });

      ctx.beginPath();
      ctx.arc(W - 52, 44, 22, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(168, 85, 247, 0.35)";
      ctx.fill();

      const prog = Math.min(1, Math.max(0, (mult - 1) / 3.4));
      const sx = 44 + prog * (W - 104);
      const sy = H - 36 - Math.pow(prog, 0.85) * (H - 76);

      ctx.strokeStyle = crashed ? "#f43f5e" : "#c084fc";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(28, H - 24);
      ctx.quadraticCurveTo(sx * 0.5, H - 24, sx, sy);
      ctx.stroke();

      ctx.font = "28px Arial";
      ctx.fillText(crashed ? "💥" : "👨‍🚀🚀", sx - 14, sy + 8);
    }
    drawSpace(false, 0);

    window.handleSpacemanHalf = () => {
      if (!flying || halfTaken) return;
      halfTaken = true;
      const halfWin = +((activeStake * 0.5) * mult).toFixed(2);
      activeStake = +(activeStake * 0.5).toFixed(2);
      RoyalEngine.creditWin(halfWin, "Spaceman 50%", false);
      b1CoinBurst(10);
      document.getElementById("sp-half-btn").classList.add("hidden");
      document.getElementById("sp-status").innerText = `Locked 50% (+₹${halfWin})! Remaining flying...`;
    };

    window.handleSpacemanMain = () => {
      const btn = document.getElementById("sp-main-btn");
      const halfBtn = document.getElementById("sp-half-btn");
      const multEl = document.getElementById("sp-mult");
      const statusEl = document.getElementById("sp-status");

      if (!flying) {
        const bet = b1BetAmount();
        if (!RoyalEngine.placeBet(bet)) return;
        flying = true;
        mult = 1.0;
        activeStake = bet;
        halfTaken = false;
        lastTs = null;
        b1Tone(520, 0.08, "triangle");

        const outcome = RoyalEngine.decideOutcome(activeStake, { minMult: 1.5, maxMult: 5.0 });
        crashPoint = outcome.isWin
          ? Math.max(1.6, outcome.multiplier + 0.35)
          : +(1.03 + Math.random() * 0.24).toFixed(2);

        btn.className = "flex-1 bg-emerald-500 text-slate-950 font-black py-2.5 rounded-xl text-xs shadow";
        btn.innerText = `CASH ₹${activeStake.toFixed(1)}`;
        halfBtn.classList.remove("hidden");
        statusEl.innerText = "Spaceman ascending...";

        stopRaf = b1TrackRaf((ts) => {
          if (!flying) return;
          if (lastTs === null) lastTs = ts;
          const dt = Math.min(ts - lastTs, 250);
          lastTs = ts;

          const rate = mult < 2.0 ? 0.00042 : 0.00085;
          mult = +(mult + dt * rate).toFixed(2);
          multEl.innerText = `${mult.toFixed(2)}x`;
          btn.innerText = `CASH ₹${(activeStake * mult).toFixed(1)}`;
          drawSpace(false, dt);

          if (mult >= crashPoint) {
            flying = false;
            if (stopRaf) stopRaf();
            multEl.innerText = `${crashPoint.toFixed(2)}x`;
            statusEl.innerText = "LOST IN SPACE!";
            drawSpace(true, dt);
            b1Tone(135, 0.25, "sawtooth");
            btn.className = "flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow";
            btn.innerText = "LAUNCH";
            halfBtn.classList.add("hidden");
          }
        });
      } else {
        flying = false;
        if (stopRaf) stopRaf();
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
              <span>Est. Payout: <strong id="lb-payout-lbl" class="text-emerald-400">₹${(b1BetAmount() * 2).toFixed(0)}</strong></span>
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

        ${b1RenderBetBar(
          `<button onclick="launchLimboRocket()" class="gold-gradient text-[#240406] font-black px-5 py-2.5 rounded-xl text-xs shadow active:scale-95">LAUNCH 🚀</button>`
        )}
      </div>
    `;

    window.setLimboTarget = (m) => {
      if (launching) return;
      targetMult = m;
      document.getElementById("lb-target-lbl").innerText = `${m}x`;
      document.getElementById("lb-payout-lbl").innerText = `₹${(b1BetAmount() * m).toFixed(0)}`;
      [1.5, 2.0, 3.0, 5.0, 10.0, 50.0].forEach(x => {
        document.getElementById(`lb-t-${x}`).className = x === m
          ? "py-1.5 rounded-lg text-[10px] font-black gold-gradient text-[#240406]"
          : "py-1.5 rounded-lg text-[10px] font-black bg-black/60 text-amber-200 border border-amber-500/30";
      });
      b1Tone(600, 0.04, "sine");
    };

    window.launchLimboRocket = () => {
      if (launching) return;
      const bet = b1BetAmount();
      if (!RoyalEngine.placeBet(bet)) return;
      launching = true;

      const resEl = document.getElementById("lb-result-mult");
      const statusEl = document.getElementById("lb-status");
      resEl.className = "text-5xl font-black gold-text";
      const outcome = RoyalEngine.decideOutcome(bet, { minMult: targetMult, maxMult: targetMult });

      let rollCount = 0;
      const anim = b1TrackTimer(setInterval(() => {
        rollCount++;
        resEl.innerText = `${(1 + Math.random() * Math.min(targetMult * 1.4, 25)).toFixed(2)}x`;
        if (rollCount >= 9) {
          clearInterval(anim);
          launching = false;
          if (outcome.isWin) {
            const hitMult = +(targetMult + Math.random() * 1.2).toFixed(2);
            const payout = +(bet * targetMult).toFixed(2);
            resEl.innerText = `${hitMult}x`;
            resEl.className = "text-5xl font-black text-emerald-400 reel-pop";
            RoyalEngine.creditWin(payout, "Limbo Rocket", targetMult >= 3);
            b1CoinBurst(16);
            statusEl.innerText = `🚀 CROSSED ${targetMult}x! Won +₹${payout}!`;
          } else {
            const failMult = +(1.0 + Math.random() * Math.max(0.1, targetMult - 1.05)).toFixed(2);
            resEl.innerText = `${failMult}x`;
            resEl.className = "text-5xl font-black text-rose-500 reel-pop";
            b1Tone(150, 0.2, "sawtooth");
            statusEl.innerText = `Stopped below ${targetMult}x! Try again.`;
          }
        }
      }, 45));
    };
  }

  // ==================== 17. TOWER LEGEND ====================
  function renderTowerLegend(el) {
    const FLOORS = [1.35, 1.85, 2.6, 3.8, 5.8, 9.5, 20.0];
    let active = false;
    let activeBet = 10;
    let currentFloor = 0;
    let safeFloorsAllowed = 0;
    let board = Array.from({ length: 7 }, () => [null, null, null]);

    el.innerHTML = `
      <div class="space-y-2 my-auto">
        <div class="rounded-2xl bg-gradient-to-b from-[#451a03] to-[#1c0a02] border-2 border-amber-400 p-2.5 cabinet-glow space-y-1.5">
          <div class="flex justify-between items-center px-1">
            <span class="text-xs font-black text-amber-300">🏰 TOWER LEGEND</span>
            <span id="tw-status" class="text-[10px] font-bold text-amber-100">Climb chests &amp; avoid Skulls!</span>
          </div>

          <div id="tw-floors" class="space-y-1"></div>
        </div>

        ${b1RenderBetBar(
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
                  <button onclick="pickTowerChest(${f},${c})" class="h-7 rounded-md text-xs font-black flex items-center justify-center ${cell === 'WIN' ? 'bg-emerald-600 text-white' : (cell === 'SKULL' ? 'bg-rose-700 text-white' : 'bg-black/60 border border-amber-500/30 text-amber-300')}">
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
      const bet = b1BetAmount();
      if (!RoyalEngine.placeBet(bet)) return;
      activeBet = bet;
      active = true;
      currentFloor = 0;
      board = Array.from({ length: 7 }, () => [null, null, null]);

      const outcome = RoyalEngine.decideOutcome(activeBet, { minMult: 1.4, maxMult: 6.0 });
      safeFloorsAllowed = outcome.isWin ? Math.min(6, Math.floor(Math.random() * 3) + 2) : 0;

      document.getElementById("tw-status").innerText = "Pick a chest on Floor 1!";
      document.getElementById("tw-cash-btn").classList.add("hidden");
      drawTower();
    };

    window.pickTowerChest = (floor, col) => {
      if (!active || floor !== currentFloor) return;

      if (currentFloor < safeFloorsAllowed) {
        board[floor][col] = "WIN";
        b1Tone(580 + currentFloor * 80, 0.08, "triangle");
        const m = FLOORS[currentFloor];
        const winVal = (activeBet * m).toFixed(1);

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
        b1Tone(135, 0.28, "sawtooth");
        document.getElementById("tw-status").innerText = "💀 SKULL TRAP! Tower collapsed!";
        document.getElementById("tw-cash-btn").classList.add("hidden");
        drawTower();
      }
    };

    window.cashOutTower = () => {
      if (!active || currentFloor === 0) return;
      active = false;
      const m = FLOORS[currentFloor - 1];
      const win = +(activeBet * m).toFixed(2);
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
    let activeBet = 10;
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

        ${b1RenderBetBar(
          `<div class="flex gap-1.5 flex-1">
            <button id="ps-start-btn" onclick="startPenaltyRound()" class="flex-1 gold-gradient text-[#240406] font-black py-2.5 rounded-xl text-xs shadow">KICK OFF</button>
            <button id="ps-cash-btn" onclick="collectPenaltyWin()" class="hidden bg-emerald-500 text-slate-950 font-black px-3 py-2.5 rounded-xl text-xs shadow">CASH ₹0</button>
          </div>`
        )}
      </div>
    `;

    window.startPenaltyRound = () => {
      if (active) return;
      const bet = b1BetAmount();
      if (!RoyalEngine.placeBet(bet)) return;
      activeBet = bet;
      active = true;
      goalsScored = 0;
      const outcome = RoyalEngine.decideOutcome(activeBet, { minMult: 1.9, maxMult: 7.0 });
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
        b1Tone(660 + goalsScored * 90, 0.1, "triangle");
        const m = STREAK_MULTS[goalsScored];
        goalsScored++;
        const winVal = (activeBet * m).toFixed(1);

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
        b1Tone(140, 0.25, "sawtooth");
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
      const win = +(activeBet * m).toFixed(2);
      RoyalEngine.creditWin(win, "Penalty Shootout", m >= 3.6);
      b1CoinBurst(16);
      document.getElementById("ps-status").innerText =
