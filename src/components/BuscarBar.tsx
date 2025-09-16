import { useState } from 'react';

interface Props {
  onBuscar: (ciudad: string) => void;
}

export default function BuscarBar({ onBuscar }: Props) {
  const [ciudad, setCiudad] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ciudad.trim()) onBuscar(ciudad.trim());
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Ej: La Paz, Cochabamba..."
        value={ciudad}
        onChange={(e) => setCiudad(e.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  );
}