let balance = 1000;
let btc = 0;

// prețuri random (simulare)
let btcPrice = Math.floor(Math.random() * 30000) + 20000;
let ethPrice = Math.floor(Math.random() * 2000) + 1000;

// afișare market
if (document.getElementById("btc")) {
    document.getElementById("btc").innerText = btcPrice;
}

if (document.getElementById("eth")) {
    document.getElementById("eth").innerText = ethPrice;
}

// afișare balance
if (document.getElementById("balance")) {
    document.getElementById("balance").innerText = balance;
}

// BUY
function buyBTC() {
    if (balance >= btcPrice) {
        balance -= btcPrice;
        btc += 1;
        alert("Ai cumpărat 1 BTC");
    } else {
        alert("Nu ai bani");
    }
}

// SELL
function sellBTC() {
    if (btc > 0) {
        balance += btcPrice;
        btc -= 1;
        alert("Ai vândut 1 BTC");
    } else {
        alert("Nu ai BTC");
    }
}