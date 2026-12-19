# Currency Converter

A simple web app that converts an amount from one currency to another using live exchange rates. Built with HTML, CSS and vanilla JavaScript.

**Live demo:** https://Shashank000001.github.io/currency_converter/

## Features

- Convert between 45+ currencies
- Flag shown next to each selected currency
- Rate is fetched only when you click **Get Exchange Rate**
- Input validation for empty, invalid or negative amounts
- Clear error message if the rate can't be loaded

## Built with

- HTML5
- CSS3
- JavaScript (`fetch` and async/await)
- [ExchangeRate-API](https://www.exchangerate-api.com) open access endpoint for exchange rates
- [Flagcdn](https://flagcdn.com) for flag images
- [Font Awesome](https://fontawesome.com) for the swap icon

## Project structure

```
currency-converter/
├── index.html     # Page structure
├── style.css      # Styling
├── codes.js       # Currency code to flag code list
└── converter.js   # Fetches rates and updates the page
```

## How to run

1. Clone the repository:
   ```bash
   git clone https://github.com/Shashank000001/currency_converter.git
   ```
2. Open the folder and double-click `index.html` to open it in your browser.

No installation or API key is needed.

## How it works

1. Pick the currencies in the **From** and **To** dropdowns and enter an amount.
2. Click **Get Exchange Rate**.
3. The app requests the latest rates for the "from" currency, finds the rate for the "to" currency, and shows `amount × rate` on the page.

## Credits

Exchange rates provided by [ExchangeRate-API](https://www.exchangerate-api.com). Rates update once a day.
