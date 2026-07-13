import { useState } from 'react';

const colors = {
  white: 'white',
  lightgray: '#f0f0f0',
  lightred: '#ffcccc',
  lightgreen: '#ccffcc',
  lightblue: '#ccccff'
};

function App() {
  const [bgColor, setBgColor] = useState('white');

  return (
    <div style={{ backgroundColor: bgColor, transition: 'background-color 0.3s', minHeight: '100vh' }}>
      <h1>Cambia colore sfondo</h1>
      <div style={{ display: 'flex', gap: '10px', margin: '20px 0', flexWrap: 'wrap' }}>
        <button
          onClick={() => setBgColor(colors.white)}
          style={{ background: colors.white, border: '1px solid #000', padding: '10px 20px', cursor: 'pointer' }}
        >
          Bianco
        </button>
        <button
          onClick={() => setBgColor(colors.lightgray)}
          style={{ background: colors.lightgray, border: '1px solid #000', padding: '10px 20px', cursor: 'pointer' }}
        >
          Grigio chiaro
        </button>
        <button
          onClick={() => setBgColor(colors.lightred)}
          style={{ background: colors.lightred, padding: '10px 20px', cursor: 'pointer' }}
        >
          Rosso chiaro
        </button>
        <button
          onClick={() => setBgColor(colors.lightgreen)}
          style={{ background: colors.lightgreen, padding: '10px 20px', cursor: 'pointer' }}
        >
          Verde chiaro
        </button>
        <button
          onClick={() => setBgColor(colors.lightblue)}
          style={{ background: colors.lightblue, padding: '10px 20px', cursor: 'pointer' }}
        >
          Blu chiaro
        </button>
      </div>
    </div>
  );
}

export default App;