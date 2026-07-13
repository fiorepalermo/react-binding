import { useState } from 'react';

const translations = {
  it: 'Benvenuto!',
  en: 'Welcome!',
  es: '¡Bienvenido!',
  fr: 'Bienvenue!'
};

function App() {
  const [language, setLanguage] = useState('it');

  return (
    <div>
      <h1>Cambia lingua messaggio</h1>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="it">Italiano</option>
        <option value="en">Inglese</option>
        <option value="es">Spagnolo</option>
        <option value="fr">Francese</option>
      </select>
      <h2>{translations[language]}</h2>
    </div>
  );
}

export default App;