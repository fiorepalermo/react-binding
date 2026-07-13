import { useState } from 'react';

function App() {
  const [nome, setNome] = useState('');
  const [cognome, setCognome] = useState('');

  const fullname = `${nome} ${cognome}`.trim();

  return (
    <div>
      <h1>Unisci nome e cognome</h1>
      <div>
        <label htmlFor="nome">Nome:</label>
        <input
          type="text"
          id="nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="cognome">Cognome:</label>
        <input
          type="text"
          id="cognome"
          value={cognome}
          onChange={(e) => setCognome(e.target.value)}
        />
      </div>
      <p>Nome completo: <strong>{fullname}</strong></p>
    </div>
  );
}

export default App;