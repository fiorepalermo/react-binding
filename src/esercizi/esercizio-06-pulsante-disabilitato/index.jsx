import { useState } from 'react';

function App() {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div>
      <h1>Pulsante disabilitato finché non spunti checkbox</h1>
      <div>
        <label htmlFor="confirm">Confermo di voler procedere:</label>
        <input
          type="checkbox"
          id="confirm"
          checked={isChecked}
          onChange={(e) => setIsChecked(e.target.checked)}
        />
      </div>
      <button disabled={!isChecked}>Esegui azione</button>
    </div>
  );
}

export default App;