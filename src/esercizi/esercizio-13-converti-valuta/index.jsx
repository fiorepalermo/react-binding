import { useState } from 'react';

const rates = {
  EUR: { symbol: '€', rate: 1 },
  USD: { symbol: '$', rate: 1.08 },
  GBP: { symbol: '£', rate: 0.85 }
};

const basePrice = 100;

function App() {
  const [currency, setCurrency] = useState('EUR');

  const convertedPrice = (basePrice * rates[currency].rate).toFixed(2);

  return (
    <div>
      <h1>Converti prezzo in diverse valute</h1>
      <p>Prezzo base: €100</p>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
      >
        <option value="EUR">Euro (EUR)</option>
        <option value="USD">Dollaro USA (USD)</option>
        <option value="GBP">Sterlina (GBP)</option>
      </select>
      <p>Prezzo convertito: <strong>{rates[currency].symbol}{convertedPrice}</strong></p>
    </div>
  );
}

export default App;