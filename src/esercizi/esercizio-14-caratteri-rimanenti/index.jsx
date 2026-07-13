import { useState } from 'react';

const maxLength = 200;

function App() {
  const [text, setText] = useState('');
  const remaining = maxLength - text.length;

  return (
    <div>
      <h1>Caratteri rimanenti in textarea</h1>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={maxLength}
        rows={5}
        cols={50}
        placeholder="Digita qui... (max 200 caratteri)"
      />
      <p>Caratteri rimanenti: {remaining}</p>
    </div>
  );
}

export default App;