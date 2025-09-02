const proxyUrl = "https://api.allorigins.win/raw?url=";
const binanceUrl = "https://api.binance.com/api/v3/ticker/24hr";

let intervalId;

async function getTop50() {
  try {
    const res = await fetch(proxyUrl + encodeURIComponent(binanceUrl));
    const data = await res.json();
    // filter USDT pairs & sort by volume
    let usdtPairs = data.filter(c => c.symbol.endsWith("USDT"));
    usdtPairs.sort((a,b) => parseFloat(b.quoteVolume) - parseFloat(a.quoteVolume));
    usdtPairs = usdtPairs.slice(0, 50);

    const tbody = document.getElementById("tableBody");
    tbody.innerHTML = "";
    usdtPairs.forEach((coin, i) => {
      const row = document.createElement("tr");
      row.innerHTML = `<td>${i+1}</td>
        <td>${coin.symbol}</td>
        <td>${parseFloat(coin.lastPrice).toFixed(4)}</td>
        <td>${parseFloat(coin.priceChangePercent).toFixed(2)}%</td>
        <td><button onclick="showDetail('${coin.symbol}')">Detail</button></td>`;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error("Fetch error:", err);
    document.getElementById("tableBody").innerHTML = "<tr><td colspan='5'>Gagal memuat data</td></tr>";
  }
}

function startScan() {
  getTop50();
  const refresh = document.getElementById("refresh").value * 60000;
  intervalId = setInterval(getTop50, refresh);
}

function stopScan() {
  clearInterval(intervalId);
}

document.getElementById("startBtn").addEventListener("click", startScan);
document.getElementById("stopBtn").addEventListener("click", stopScan);

function showDetail(symbol) {
  document.getElementById("chartTitle").innerText = symbol + " — Custom Chart";
  document.getElementById("tvLink").href = "https://www.tradingview.com/chart/?symbol=BINANCE:" + symbol;
  // Chart candlestick dll bisa ditambahkan disini
}
