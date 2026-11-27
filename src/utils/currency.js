
const EXCHANGE_API = "https://open.er-api.com/v6/latest/USD";

let exchangeRate = 85; // Fallback rate if API is unavailable

let exchangePromise = null;

export const loadExchangeRate = async () => {
  if (!exchangePromise) {
    exchangePromise = fetch(EXCHANGE_API)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch exchange rate");
        }
        return response.json();
      })
      .then((result) => {
        if (result.result !== "success" || !result.rates?.INR) {
          throw new Error("Invalid exchange rate response");
        }

        exchangeRate = result.rates.INR;
        return exchangeRate;
      })
      .catch((error) => {
        console.error("Currency API error:", error);
        exchangePromise = null;
        return exchangeRate;
      });
  }

  return exchangePromise;
};

export const formatINR = (usdPrice) => {
  const inrPrice = Number(usdPrice || 0) * exchangeRate;

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(inrPrice);
};

export const getExchangeRate = () => exchangeRate;
window.dispatchEvent(new Event("currency-rate-updated"));