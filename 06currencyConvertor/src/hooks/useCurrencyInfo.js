import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [state, setState] = useState({
    currency: null,
    data: {},
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    fetch(
      `https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`,
      { signal: controller.signal },
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Currency request failed (${response.status})`);
        }
        return response.json();
      })
      .then((response) => {
        setState({
          currency,
          data: response[currency] ?? {},
          error: null,
        });
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setState({ currency, data: {}, error: requestError });
        }
      });

    return () => controller.abort();
  }, [currency]);

  return {
    data: state.data,
    loading: state.currency !== currency,
    error: state.currency === currency ? state.error : null,
  };
}

export default useCurrencyInfo;