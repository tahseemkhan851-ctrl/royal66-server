const PAYMENT_SERVER_URL = "https://royal66-payment-server.onrender.com";

async function submitDepositRequest() {
  const amt = parseFloat(document.getElementById("deposit-amount-input").value);
  const utr = document.getElementById("deposit-utr-input").value.trim();
  const mobile = String(localStorage.getItem("royal66_mobile") || "").trim();

  if (!amt || amt < 100) {
    return alert("Minimum deposit ₹100 hai.");
  }

  if (!/^\d{12}$/.test(utr)) {
    return alert("Sahi 12-digit numeric UTR number dalein (sirf 12 numbers).");
  }

  try {
    const res = await fetch(`${PAYMENT_SERVER_URL}/api/payment/verify-deposit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mobile: mobile || "9509291739",
        amount: amt,
        utr
      })
    });

    const data = await res.json();

    if (!res.ok || !data.ok) {
      return alert(data.error || "UTR verify nahi ho paaya.");
    }

    const credited = Number(data.creditedAmount ?? amt);
    appState.depositCash += credited;
    appState.totalDeposited += credited;
    appState.anchorDeposit = credited;
    appState.roundsPlayed = 0;

    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    appState.transactions.unshift({
      reqId: "DEP-" + Date.now(),
      type: "UPI Deposit",
      amount: credited,
      status: "Credited",
      info: `UTR: ${utr}`,
      date: timeStr
    });

    document.getElementById("deposit-utr-input").value = "";
    closeModal("deposit-modal");
    saveState();
    playWinFanfare();
    alert(data.message || `₹${credited} wallet mein add ho gaye hain.`);
  } catch (err) {
    alert("Payment server se connect nahi ho paaya. Thodi der baad try karein.");
  }
}
