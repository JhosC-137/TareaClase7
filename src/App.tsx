import { useState } from 'react';
import BuscarBar from './components/BuscarBar';
import ClimaCard from './components/ClimaCard';
import { obtenerClima } from './services/weather';
import type { ClimaData } from './types/Clima';
import './App.css';

function App() {
  const [clima, setClima] = useState<ClimaData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const manejarBusqueda = async (ciudad: string) => {
    const resultado = await obtenerClima(ciudad);
    if (resultado) {
      setClima(resultado);
      setError(null);
    } else {
      setClima(null);
      setError('Ciudad no encontrada o error en la API.');
    }
  };

  return (
    <div className="App">
      <h1>Clima Andino 🌦️</h1>
      <BuscarBar onBuscar={manejarBusqueda} />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {clima && <ClimaCard data={clima} />}
    </div>
  );
}

export default App;