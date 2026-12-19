const BASE_URL = "https://open.er-api.com/v6/latest";

const form = document.querySelector("form");
const amountInput = document.querySelector(".amount input");
const selects = document.querySelectorAll(".dropdown select");
const fromSelect = document.querySelector('select[name="from"]');
const toSelect = document.querySelector('select[name="to"]');
const msg = document.querySelector(".msg");
const button = document.querySelector("form button");

// Fill both dropdowns with all currencies
selects.forEach((select) => {
  select.innerHTML = "";
  for (const code in countryList) {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = code;
    select.append(option);
  }
  select.value = select.name === "from" ? "USD" : "INR";

  select.addEventListener("change", () => {
    updateFlag(select);
    // getExchangeRate();
  });
}); 

// Change the flag next to a dropdown
function updateFlag(select) {
  const img = select.parentElement.querySelector("img");
 img.src = `https://flagsapi.com/${countryList[select.value].toUpperCase()}/flat/64.png`;
  img.alt = `${select.value} flag`;
}

// Fetch the rate and show the result
async function getExchangeRate() {
  const amount = Number(amountInput.value);
  if (amountInput.value.trim() === "" || !Number.isFinite(amount) || amount <= 0) {
    msg.textContent = "Enter an amount greater than 0";
    return;
  }

  const from = fromSelect.value;
  const to = toSelect.value;
  msg.textContent = "Getting exchange rate...";
  button.disabled = true;

  try {
    const response = await fetch(`${BASE_URL}/${from}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    const rate = data.rates?.[to];
    if (data.result !== "success" || !rate) throw new Error("Rate not available");

    msg.textContent = `${amount} ${from} = ${(amount * rate).toFixed(2)} ${to}`;
  } catch (error) {
    console.error(error);
    msg.textContent = "Could not get the rate. Check your internet and try again.";
  } finally {
    button.disabled = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  getExchangeRate();
});

selects.forEach(updateFlag);
getExchangeRate();