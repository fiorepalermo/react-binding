import { useState } from 'react';

function App() {
  const [title, setTitle] = useState('Testo predefinito');

  return (
    <div>
      <h1>{title}</h1>
      <div>
        <label htmlFor="input-text">Nuovo testo:</label>
        <input 
          type="text" 
          id="input-text" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
    </div>
  );
}

export default App;