import { useState } from 'react';
import Esercizio01 from './esercizi/esercizio-01-caratteri-tempo-reale';
import Esercizio02 from './esercizi/esercizio-02-conteggio-caratteri';
import Esercizio03 from './esercizi/esercizio-03-filtro-nomi';
import Esercizio04 from './esercizi/esercizio-04-aggiorna-h1';
import Esercizio05 from './esercizi/esercizio-05-unisci-nome-cognome';
import Esercizio06 from './esercizi/esercizio-06-pulsante-disabilitato';
import Esercizio07 from './esercizi/esercizio-07-stile-checkbox';
import Esercizio08 from './esercizi/esercizio-08-allineamento-radio';
import Esercizio09 from './esercizi/esercizio-09-colore-sfondo';
import Esercizio10 from './esercizi/esercizio-10-ridimensiona-testo';
import Esercizio11 from './esercizi/esercizio-11-lingua-select';
import Esercizio12 from './esercizi/esercizio-12-filtra-lista';
import Esercizio13 from './esercizi/esercizio-13-converti-valuta';
import Esercizio14 from './esercizi/esercizio-14-caratteri-rimanenti';
import Esercizio15 from './esercizi/esercizio-15-avvisi-textarea';

const esercizi = [
  { id: 1, name: 'Caratteri tempo reale', component: Esercizio01 },
  { id: 2, name: 'Conteggio caratteri', component: Esercizio02 },
  { id: 3, name: 'Filtro nomi', component: Esercizio03 },
  { id: 4, name: 'Aggiorna h1', component: Esercizio04 },
  { id: 5, name: 'Unisci nome e cognome', component: Esercizio05 },
  { id: 6, name: 'Pulsante disabilitato', component: Esercizio06 },
  { id: 7, name: 'Stile checkbox', component: Esercizio07 },
  { id: 8, name: 'Allineamento radio', component: Esercizio08 },
  { id: 9, name: 'Colore sfondo', component: Esercizio09 },
  { id: 10, name: 'Ridimensiona testo', component: Esercizio10 },
  { id: 11, name: 'Lingua select', component: Esercizio11 },
  { id: 12, name: 'Filtra lista', component: Esercizio12 },
  { id: 13, name: 'Converti valuta', component: Esercizio13 },
  { id: 14, name: 'Caratteri rimanenti', component: Esercizio14 },
  { id: 15, name: 'Avvisi textarea', component: Esercizio15 },
];

function App() {
  const [current, setCurrent] = useState(null);

  if (current) {
    const Esercizio = esercizi.find(e => e.id === current)?.component;
    return (
      <div>
        <nav style={{ background: '#f0f0f0', padding: '10px', marginBottom: '20px' }}>
          <button onClick={() => setCurrent(null)} style={{ marginRight: '10px' }}>
            Indietro
          </button>
          <span>Esercizio {current}</span>
        </nav>
        {Esercizio && <Esercizio />}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>React Binding - Esercizi</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '15px' }}>
        {esercizi.map(e => (
          <div
            key={e.id}
            onClick={() => setCurrent(e.id)}
            style={{
              border: '1px solid #ddd',
              padding: '15px',
              borderRadius: '8px',
              cursor: 'pointer',
              background: '#fafafa',
              transition: 'all 0.2s'
            }}
          >
            <h3 style={{ margin: 0 }}>Esercizio {e.id}: {e.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
