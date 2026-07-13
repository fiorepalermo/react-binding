import { useState } from 'react';

const sizes = {
  small: '12px',
  medium: '18px',
  large: '24px',
  xlarge: '36px'
};

function App() {
  const [fontSize, setFontSize] = useState(sizes.medium);

  return (
    <div>
      <h1>Ridimensiona testo</h1>
      <p style={{
        margin: '20px 0',
        padding: '10px',
        border: '1px solid #ccc',
        fontSize: fontSize
      }}>
        Testo da ridimensionare. Prova a cambiare la dimensione del carattere.
      </p>
      <div>
        <label htmlFor="small">Piccolo:</label>
        <input
          type="radio"
          id="small"
          name="fontsize"
          value="small"
          checked={fontSize === sizes.small}
          onChange={() => setFontSize(sizes.small)}
        />
      </div>
      <div>
        <label htmlFor="medium">Medium:</label>
        <input
          type="radio"
          id="medium"
          name="fontsize"
          value="medium"
          checked={fontSize === sizes.medium}
          onChange={() => setFontSize(sizes.medium)}
        />
      </div>
      <div>
        <label htmlFor="large">Grande:</label>
        <input
          type="radio"
          id="large"
          name="fontsize"
          value="large"
          checked={fontSize === sizes.large}
          onChange={() => setFontSize(sizes.large)}
        />
      </div>
      <div>
        <label htmlFor="xlarge">Molto grande:</label>
        <input
          type="radio"
          id="xlarge"
          name="fontsize"
          value="xlarge"
          checked={fontSize === sizes.xlarge}
          onChange={() => setFontSize(sizes.xlarge)}
        />
      </div>
    </div>
  );
}

export default App;