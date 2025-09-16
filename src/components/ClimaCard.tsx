import type { ClimaData } from '../types/Clima';

export default function ClimaCard({ data }: { data: ClimaData }) {
  const icono = data.weather[0].icon;
  const descripcion = data.weather[0].description;

  return (
    <div>
      <h2>{data.name}</h2>
      <p>{descripcion}</p>
      <p>🌡️ {data.main.temp}°C</p>
      <p>💧 Humedad: {data.main.humidity}%</p>
      <img src={`https://openweathermap.org/img/wn/${icono}@2x.png`} alt="Icono clima" />
    </div>
  );
}