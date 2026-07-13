import { useState } from 'react';

function App() {
  const [alignment, setAlignment] = useState('left');

  return (
    <div>
      <h1>Cambia allineamento testo</h1>
      <p style={{
        margin: '20px 0',
        padding: '10px',
        border: '1px solid #ccc',
        textAlign: alignment
      }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
      </p>
      <div>
        <label htmlFor="left">Sinistra:</label>
        <input
          type="radio"
          id="left"
          name="alignment"
          value="left"
          checked={alignment === 'left'}
          onChange={() => setAlignment('left')}
        />
      </div>
      <div>
        <label htmlFor="center">Centro:</label>
        <input
          type="radio"
          id="center"
          name="alignment"
          value="center"
          checked={alignment === 'center'}
          onChange={() => setAlignment('center')}
        />
      </div>
      <div>
        <label htmlFor="right">Destra:</label>
        <input
          type="radio"
          id="right"
          name="alignment"
          value="right"
          checked={alignment === 'right'}
          onChange={() => setAlignment('right')}
        />
      </div>
    </div>
  );
}

export default App;