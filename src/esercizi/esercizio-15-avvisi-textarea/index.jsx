import { useState } from 'react';

const minLength = 10;
const maxLength = 100;

function App() {
  const [text, setText] = useState('');
  const length = text.length;

  let alert = null;
  if (length < minLength) {
    alert = (
      <div style={{ padding: '10px', margin: '5px 0', borderRadius: '4px', backgroundColor: '#ffcccc', color: '#800' }}>
        Testo troppo corto! (minimo {minLength} caratteri)
      </div>
    );
  } else if (length > maxLength) {
    alert = (
      <div style={{ padding: '10px', margin: '5px 0', borderRadius: '4px', backgroundColor: '#ff9999', color: '#900' }}>
        Testo troppo lungo! (massimo {maxLength} caratteri)
      </div>
    );
  } else {
    alert = (
      <div style={{ padding: '10px', margin: '5px 0', borderRadius: '4px', backgroundColor: '#ccffcc', color: '#060' }}>
        Lunghezza ottimale!
      </div>
    );
  }

  return (
    <div>
      <h1>Avvisi textarea</h1>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        cols={50}
        placeholder="Digita qui..."
      />
      {alert}
    </div>
  );
}

export default App;