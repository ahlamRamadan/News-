const apiKeyR = `3622f7fe779cf2379fd5d68c`;

async function getExchangeRates() {
  try {
    const response = await fetch(
      `https://v6.exchangerate-api.com/v6/${apiKeyR}/latest/EGP`,
    );
    const data = await response.json();
    const usdRate = (1 / data.conversion_rates.USD).toFixed(2);
    const sarRate = (1 / data.conversion_rates.SAR).toFixed(2);
    document.getElementById("usd-rate").textContent = `${usdRate} EGP`;
    document.getElementById("sar-rate").textContent = `${sarRate} EGP`;
  } catch (error) {
    console.log("Exchange Error:", error);
  }
}
getExchangeRates()
