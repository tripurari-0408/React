import { useState } from "react";
import { InputBox } from "./components";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import "./App.css";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);
  const { data: currencyInfo, loading, error } = useCurrencyInfo(from);

  const options = Object.keys(currencyInfo);

  const swap = () => {
    const previousAmount = amount;
    const previousConvertedAmount = convertedAmount;

    setFrom(to);
    setTo(from);
    setAmount(previousConvertedAmount);
    setConvertedAmount(previousAmount);
  };

  const convert = () => {
    const rate = currencyInfo[to];

    if (amount <= 0 || !rate) {
      setConvertedAmount(0);
      return;
    }

    setConvertedAmount(amount * rate);
  };

  return (
    <main className="app-shell">
      <section className="converter-card" aria-labelledby="converter-title">
        <header className="converter-header">
          <span className="eyebrow">Live currency rates</span>
          <h1 id="converter-title">Currency Converter</h1>
          <p>Quickly convert between currencies with up-to-date rates.</p>
        </header>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            convert();
          }}
        >
          <InputBox
            label="You send"
            amount={amount}
            currencyOptions={options}
            onCurrencyChange={setFrom}
            selectCurrency={from}
            onAmountChange={setAmount}
          />

          <div className="swap-row">
            <button
              type="button"
              className="swap-button"
              onClick={swap}
              aria-label={`Swap ${from} and ${to}`}
              disabled={loading}
            >
              <span aria-hidden="true">⇅</span>
              Swap
            </button>
          </div>

          <InputBox
            label="You receive"
            amount={convertedAmount}
            currencyOptions={options}
            onCurrencyChange={setTo}
            selectCurrency={to}
            amountDisable
          />

          <div className="status" aria-live="polite">
            {loading && "Loading exchange rates…"}
            {!loading && error && "Rates are unavailable. Please try again."}
            {!loading && !error && currencyInfo[to] && (
              <>
                1 {from.toUpperCase()} = {currencyInfo[to].toFixed(4)}{" "}
                {to.toUpperCase()}
              </>
            )}
          </div>

          <button
            type="submit"
            className="convert-button"
            disabled={loading || Boolean(error) || amount <= 0}
          >
            Convert {from.toUpperCase()} to {to.toUpperCase()}
          </button>
        </form>
      </section>
    </main>
  );
}

export default App;
