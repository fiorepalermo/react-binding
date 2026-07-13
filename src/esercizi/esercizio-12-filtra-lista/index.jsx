import { useState } from 'react';

const items = [
  { name: 'Mela', category: 'frutta' },
  { name: 'Banana', category: 'frutta' },
  { name: 'Carota', category: 'verdura' },
  { name: 'Broccoli', category: 'verdura' },
  { name: 'Cioccolato', category: 'dolce' },
  { name: 'Torta', category: 'dolce' },
  { name: 'Pera', category: 'frutta' },
  { name: 'Zucchina', category: 'verdura' }
];

function App() {
  const [category, setCategory] = useState('all');

  const filteredItems = category === 'all'
    ? items
    : items.filter(item => item.category === category);

  return (
    <div>
      <h1>Filtra lista per attributo</h1>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="all">Tutti</option>
        <option value="frutta">Frutta</option>
        <option value="verdura">Verdura</option>
        <option value="dolce">Dolce</option>
      </select>
      <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
        {filteredItems.map((item, index) => (
          <li key={index} style={{ padding: '5px 0', borderBottom: '1px solid #eee' }}>
            {item.name} ({item.category})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;