import { useState } from 'react';

function App() {
  const [styles, setStyles] = useState({
    bold: false,
    italic: false,
    underline: false,
    highlight: false
  });

  const toggleStyle = (styleName) => {
    setStyles(prev => ({ ...prev, [styleName]: !prev[styleName] }));
  };

  return (
    <div>
      <h1>Applica/rimuovi stile con checkbox</h1>
      <p style={{
        margin: '20px 0',
        fontSize: '24px',
        fontWeight: styles.bold ? 'bold' : 'normal',
        fontStyle: styles.italic ? 'italic' : 'normal',
        textDecoration: styles.underline ? 'underline' : 'none',
        backgroundColor: styles.highlight ? 'yellow' : 'transparent'
      }}>
        Testo da stilizzare
      </p>
      <div>
        <label htmlFor="bold">Grassetto:</label>
        <input
          type="checkbox"
          id="bold"
          checked={styles.bold}
          onChange={() => toggleStyle('bold')}
        />
      </div>
      <div>
        <label htmlFor="italic">Corsivo:</label>
        <input
          type="checkbox"
          id="italic"
          checked={styles.italic}
          onChange={() => toggleStyle('italic')}
        />
      </div>
      <div>
        <label htmlFor="underline">Sottolineato:</label>
        <input
          type="checkbox"
          id="underline"
          checked={styles.underline}
          onChange={() => toggleStyle('underline')}
        />
      </div>
      <div>
        <label htmlFor="highlight">Evidenziato:</label>
        <input
          type="checkbox"
          id="highlight"
          checked={styles.highlight}
          onChange={() => toggleStyle('highlight')}
        />
      </div>
    </div>
  );
}

export default App;