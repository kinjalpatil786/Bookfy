import React, { useState, useEffect } from 'react';

const CurrencyExchange = () => {
  const [currencies, setCurrencies] = useState([]);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [amount, setAmount] = useState(1);
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = '566010fe6db55c4bfcd5d301';

  // Fetch all currencies once
  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const response = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`);
        const data = await response.json();
        setCurrencies(Object.keys(data.conversion_rates));
      } catch (error) {
        console.error('Error fetching currencies:', error);
      }
    };
    fetchCurrencies();
  }, []);

  // Fetch conversion rate with debouncing
  useEffect(() => {
    if (!fromCurrency || !toCurrency) return;

    if (fromCurrency === toCurrency) {
      setConvertedAmount(amount.toFixed(2));
      return;
    }

    setLoading(true);
    const timeoutId = setTimeout(async () => {
      try {
        const response = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${fromCurrency}`);
        const data = await response.json();
        const rate = data.conversion_rates[toCurrency];
        setConvertedAmount((amount * rate).toFixed(2));
      } catch (error) {
        console.error('Error fetching conversion rate:', error);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [fromCurrency, toCurrency, amount]);

  // Swap currencies function
  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', justifyContent: 'center', alignItems: 'center', padding: '2rem' }}>
      <div style={{ maxWidth: '400px', width: '100%', padding: '2rem', border: '1px solid #ccc', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', backgroundColor: '#f9f9f9' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Currency Exchange</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            min="0"
            style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc', fontSize: '1rem' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
            <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)} style={{ flex: 1, padding: '0.5rem', borderRadius: '6px', border: '1px solid #ccc' }}>
              {currencies.map((cur) => (
                <option key={cur} value={cur}>{cur}</option>
              ))}
            </select>

            <button
              onClick={handleSwap}
              style={{ padding: '0 1rem', borderRadius: '50%', border: 'none', backgroundColor: '#007bff', color: '#fff', cursor: 'pointer' }}
              title="Swap Currencies"
            >
              ⇄
            </button>

            <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)} style={{ flex: 1, padding: '0.5rem', borderRadius: '6px', border: '1px solid #ccc' }}>
              {currencies.map((cur) => (
                <option key={cur} value={cur}>{cur}</option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', marginTop: '1rem', color: '#007bff' }}>Fetching latest rates...</p>
        ) : (
          convertedAmount !== null && (
            <p style={{ marginTop: '1.5rem', fontWeight: 'bold', textAlign: 'center', fontSize: '1.1rem' }}>
              {amount} {fromCurrency} = {convertedAmount} {toCurrency}
            </p>
          )
        )}
      </div>
    </div>
  );
};

export default CurrencyExchange;
