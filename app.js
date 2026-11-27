// APNA UPI ID YAHAN SET KAREIN
const MERCHANT_UPI_ID = "yourname@upi";
const MERCHANT_NAME = "EK5Gaming";

// VIP Levels (Cumulative Deposit ke hisaab se)
const VIP_LEVELS = [
  { level: 0, name: "VIP 0", minDeposit: 0, weekly: 0, upgrade: 0, gullak: "0.5%" },
  { level: 1, name: "VIP 1", minDeposit: 200, weekly: 3, upgrade: 7, gullak: "0.6%" },
  { level: 2, name: "VIP 2", minDeposit: 1000, weekly: 11, upgrade: 37, gullak: "0.8%" },
  { level: 3, name: "VIP 3", minDeposit: 5000, weekly: 37, upgrade: 177, gullak: "1.1%" },
  { level: 4, name: "VIP 4", minDeposit: 20000, weekly: 177, upgrade: 777, gullak: "1.7%" },
  { level: 5, name: "VIP 5", minDeposit: 50000, weekly: 777, upgrade: 2777, gullak: "2.5%" }
];

// Quick Mini-Games List (3-Column Grid ke liye)
const GAMES_LIST = [
  { id: "aviator", name: "Aviator", icon: "✈️", cat: ["HOT", "GAMES"], color: "from-red-600 to-rose-900", tag: "HOT" },
  { id: "mines", name: "Mines", icon: "💣", cat: ["HOT", "GAMES"], color: "from-sky-600 to-indigo-900", tag: "HOT" },
  { id: "fortune", name: "Fortune Gems", icon: "💎", cat: ["HOT", "SLOT"], color: "from-amber-500 to-yellow-800", tag: "500X" },
  { id: "dragon", name: "Dragon Tiger", icon: "🐉", cat: ["HOT", "CASINO"], color: "from-orange-600 to-red-900", tag: "LIVE" },
  { id: "spin", name: "Lucky Spin", icon: "🎡", cat: ["HOT", "SLOT"], color: "from-purple-600 to-fuchsia-900", tag: "NEW" },
  { id: "dice", name: "Super Dice", icon: "🎲", cat: ["GAMES", "CASINO"], color: "from-emerald-600 to-teal-900", tag: "" },
  { id: "andar", name: "Andar Bahar", icon: "🃏", cat: ["CASINO"], color: "from-rose-600 to-pink-900", tag: "" },
  { id: "fish", name: "Ocean King", icon: "🦈", cat: ["FISHING", "HOT"], color: "from-cyan-600 to-blue-900", tag: "" },
  { id: "custom", name: "Your Video Game", icon: "🎬", cat: ["HOT", "GAMES", "SLOT"], color: "from-amber-400 to-orange-700", tag: "SOON" }
];

// App State
let appState = JSON.parse(localStorage.getItem("ek5HubState")) || {
  isNewUser: true,
  depositCash: 0,
  bonusCash: 0,
  totalDeposited: 0,
  usedPromoCodes: [],
  bankDetails: { name: "", account: "", ifsc: "" },
  transactions: []
};

let currentCategory = "HOT";

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.innerText = val;
}

function setWidth(id, pct) {
  const el = document.getElementById(id);
  if (el) el.style.width = `${pct}%`;
}

function saveState() {
  localStorage.setItem("ek5HubState", JSON.stringify(appState));
  renderUI();
}

// First Login par ₹10 se ₹30 Random Bonus
function checkWelcomeBonus() {
  if (appState.isNewUser) {
    const randomBonus = Math.floor(Math.random() * 21) + 10;
    appState.bonusCash += randomBonus;
    appState.isNewUser = false;
    appState.transactions.unshift({
      type: "Welcome Bonus",
      amount: randomBonus,
      status: "Credited",
      date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });

    setText("random-bonus-amount", randomBonus);
    openModal("welcome-modal");
    saveState();
  }
}

// Current VIP Level Calculate Karna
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

// Poora UI Render Karna
function renderUI() {
  const totalBal = appState.depositCash + appState.bonusCash;
  setText("wallet-balance", totalBal.toFixed(2));
  setText("profile-balance", totalBal.toFixed(2));
  setText("profile-withdrawable", appState.depositCash.toFixed(2));
  setText("withdrawable-display", appState.depositCash.toFixed(2));

  const { current, next } = getVIPStatus();
  setText("home-vip-pill", current.name);
  setText("profile-vip-tag", current.name);
  setText("profile-card-vip", current.name);
  setText("vip-screen-current", current.name);

  setText("vip-weekly-val", current.weekly > 0 ? `₹${current.weekly} / week` : "₹0 (Unlock VIP 1)");
  setText("vip-upgrade-val", current.upgrade > 0 ? `₹${current.upgrade} unlocked` : "₹0 (Unlock VIP 1)");
  setText("vip-gullak-val", `${current.gullak} on every bet`);

  if (next) {
    const remaining = next.minDeposit - appState.totalDeposited;
    const pct = Math.min(100, (appState.totalDeposited / next.minDeposit) * 100);
    setText("vip-curr-dep", appState.totalDeposited);
    setText("vip-next-target", next.minDeposit);
    setWidth("vip-screen-bar", pct);

    setText("profile-vip-hint", `Upgrade to ${next.name} with ₹${remaining}`);
    setWidth("profile-vip-bar", pct);
  } else {
    setWidth("vip-screen-bar", 100);
    setText("profile-vip-hint", "Max VIP Level Unlocked!");
    setWidth("profile-vip-bar", 100);
  }

  const scroller = document.getElementById("vip-cards-scroller");
  if (scroller) {
    scroller.innerHTML = VIP_LEVELS.map(v => {
      const unlocked = appState.totalDeposited >= v.minDeposit;
      return `
        <div class="min-w-[135px] rounded-xl p-3 border ${unlocked ? 'bg-gradient-to-b from-amber-500/30 to-[#3d0a0e] border-amber-400' : 'bg-[#2b0608] border-amber-500/20 opacity-70'}">
          <div class="flex justify-between items-center">
            <span class="font-black text-sm text-amber-300">${v.name}</span>
            <span class="text-xs">${unlocked ? '✅' : '🔒'}</span>
          </div>
          <p class="text-[10px] text-amber-100/80 mt-2">Accumulate Deposit</p>
          <p class="text-xs font-extrabold text-white">₹${v.minDeposit}</p>
        </div>
      `;
    }).join("");
  }

  if (appState.bankDetails.account) {
    const bName = document.getElementById("bank-name");
    const bAcc = document.getElementById("bank-account");
    const bIfsc = document.getElementById("bank-ifsc");
    if (bName) bName.value = appState.bankDetails.name;
    if (bAcc) bAcc.value = appState.bankDetails.account;
    if (bIfsc) bIfsc.value = appState.bankDetails.ifsc;
  }

  const txEl = document.getElementById("transaction-list");
  if (txEl && appState.transactions.length > 0) {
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

function filterGames(category) {
  currentCategory = category;
  ["HOT", "CASINO", "SLOT", "GAMES", "FISHING"].forEach(cat => {
    const btn = document.getElementById(`cat-${cat}`);
    if (!btn) return;
    if (cat === category) {
      btn.classList.remove("inactive-cat");
      btn.classList.add("active-cat");
    } else {
      btn.classList.remove("active-cat");
      btn.classList.add("inactive-cat");
    }
  });
  renderGamesGrid();
}

function renderGamesGrid() {
  const grid = document.getElementById("games-grid");
  if (!grid) return;
  const filtered = GAMES_LIST.filter(g => g.cat.includes(currentCategory));
  grid.innerHTML = filtered.map(game => `
    <div onclick="openGame('${game.id}')" class="rounded-xl bg-gradient-to-b ${game.color} border border-amber-400/40 p-2 flex flex-col items-center justify-between aspect-square relative overflow-hidden cursor-pointer active:scale-95 transition shadow">
      ${game.tag ? `<span class="absolute top-1 right-1 bg-amber-400 text-[#240406] text-[8px] font-black px-1.5 rounded">${game.tag}</span>` : ""}
      <div class="flex-1 flex items-center justify-center text-3xl drop-shadow">
        ${game.icon}
      </div>
      <p class="text-[10px] font-extrabold text-center text-white leading-tight truncate w-full bg-black/40 py-0.5 px-1 rounded">
        ${game.name}
      </p>
    </div>
  `).join("");
}

function openGame(idOrName) {
  if (typeof window.mountRoyalGame === "function") {
    window.mountRoyalGame(idOrName);
  } else {
    alert(`${idOrName} game engine load nahi hua. Main ROYAL66 engine aur app.html ka script order check karein.`);
  }
}

function setDepositAmount(amt) {
  const inp = document.getElementById("deposit-amount-input");
  if (inp) inp.value = amt;
  updateQRCode();
}

function updateQRCode() {
  const inp = document.getElementById("deposit-amount-input");
  const amt = parseFloat(inp && inp.value) || 200;
  setText("qr-display-amount", amt);
  const upiString = `upi://pay?pa=${MERCHANT_UPI_ID}&pn=${encodeURIComponent(MERCHANT_NAME)}&am=${amt}&cu=INR`;
  const img = document.getElementById("upi-qr-image");
  if (img) img.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiString)}`;
}

function submitDepositRequest() {
  const amt = parseFloat(document.getElementById("deposit-amount-input")?.value);
  const utr = (document.getElementById("deposit-utr-input")?.value || "").trim();
  if (!amt || amt < 50) return alert("Minimum deposit ₹50 hai.");
  if (!/^\d{12}$/.test(utr)) return alert("Kripya sahi 12-digit numeric UTR number dalein.");

  appState.depositCash += amt;
  appState.totalDeposited += amt;
  appState.transactions.unshift({
    type: "UPI Deposit",
    amount: amt,
    status: "Approved",
    info: `UTR: ${utr}`,
    date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });

  const utrInp = document.getElementById("deposit-utr-input");
  if (utrInp) utrInp.value = "";
  closeModal("deposit-modal");
  saveState();
  alert(`₹${amt} wallet mein add ho gaya!`);
}

function submitWithdrawRequest() {
  const name = (document.getElementById("bank-name")?.value || "").trim();
  const account = (document.getElementById("bank-account")?.value || "").trim();
  const ifsc = ((document.getElementById("bank-ifsc")?.value || "").trim()).toUpperCase();
  const amt = parseFloat(document.getElementById("withdraw-amount")?.value);

  if (!name || !account || !ifsc) return alert("Bank details (Name, Account, IFSC) zaroori hain.");
  if (!amt || amt < 200) return alert("Minimum withdrawal ₹200 hai.");
  if (amt > appState.depositCash) return alert("Insufficient withdrawable balance!");

  appState.bankDetails = { name, account, ifsc };
  appState.depositCash -= amt;
  appState.transactions.unshift({
    type: "Bank Withdraw",
    amount: amt,
    status: "Pending",
    info: `A/C: ****${account.slice(-4)}`,
    date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });

  const wInp = document.getElementById("withdraw-amount");
  if (wInp) wInp.value = "";
  closeModal("withdraw-modal");
  saveState();
  alert("Withdrawal request submit ho gayi hai!");
}

function redeemPromoCode() {
  const inp = document.getElementById("promo-code-input");
  const code = ((inp?.value || "").trim()).toUpperCase();
  if (!code) return alert("Promo code dalein.");
  if (appState.usedPromoCodes.includes(code)) return alert("Ye code pehle hi claim ho chuka hai.");

  if (code === "WELCOME20" || code === "BONUS50") {
    const reward = code === "WELCOME20" ? 20 : 50;
    appState.bonusCash += reward;
    appState.usedPromoCodes.push(code);
    appState.transactions.unshift({
      type: `Promo (${code})`,
      amount: reward,
      status: "Credited",
      date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });
    if (inp) inp.value = "";
    saveState();
    alert(`Congrats! ₹${reward} bonus credit ho gaya.`);
  } else {
    alert("Invalid Promo Code! Test ke liye WELCOME20 try karein.");
  }
}

function spinLuckyWheel() {
  const wheel = document.getElementById("wheel-spinner");
  if (!wheel) return;
  const deg = 720 + Math.floor(Math.random() * 360);
  wheel.style.transform = `rotate(${deg}deg)`;
  setTimeout(() => {
    alert("Spin complete! Daily bonus reward claim ho gaya.");
  }, 1050);
}

function copyInviteCode() {
  navigator.clipboard?.writeText("8KJKYNN");
  alert("Invitation Code 8KJKYNN copy ho gaya!");
}

function shareReferral(platform) {
  alert(`${platform} share link ready: https://ek5-hub.app/?ref=8KJKYNN`);
}

function switchScreen(name) {
  ["home", "vip", "promo", "earn", "mine"].forEach(s => {
    document.getElementById(`screen-${s}`)?.classList.add("hidden");
  });
  document.getElementById(`screen-${name}`)?.classList.remove("hidden");

  const header = document.getElementById("main-header");
  if (header) header.style.display = name === "home" ? "flex" : "none";

  ["home", "promo", "earn", "mine"].forEach(n => {
    const navBtn = document.getElementById(`nav-${n}`);
    if (!navBtn) return;
    if (n === name) {
      navBtn.classList.remove("text-amber-200/60");
      navBtn.classList.add("text-amber-400");
    } else {
      navBtn.classList.remove("text-amber-400");
      navBtn.classList.add("text-amber-200/60");
    }
  });
}

function openModal(id) {
  if (id === "deposit-modal") updateQRCode();
  document.getElementById(id)?.classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id)?.classList.add("hidden");
}

function resetDemoData() {
  localStorage.removeItem("ek5HubState");
  location.reload();
}

window.addEventListener("DOMContentLoaded", () => {
  checkWelcomeBonus();
  renderUI();
});