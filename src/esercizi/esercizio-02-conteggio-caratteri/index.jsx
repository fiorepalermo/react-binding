import { useState } from 'react';

function App() {
  const [text, setText] = useState('');

  return (
    <div>
      <h1>Conteggio caratteri</h1>
      <div>
        <label htmlFor="input-text">Digita qualcosa:</label>
        <input
          type="text"
          id="input-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <p>Caratteri inseriti: {text.length}</p>
    </div>
  );
}

export default App;