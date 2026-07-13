import { useState } from 'react';

const names = ['Mario', 'Luca', 'Giovanni', 'Anna', 'Sofia', 'Marco', 'Alessandro', 'Chiara'];

function App() {
  const [filter, setFilter] = useState('');

  const filteredNames = names.filter(name =>
    name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h1>Filtra qui il tuo nome</h1>
      <div>
        <label htmlFor="filter-input">Filtra nomi:</label>
        <input
          type="text"
          id="filter-input"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
        {filteredNames.map((name, index) => (
          <li key={index} style={{ padding: '5px 0' }}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;