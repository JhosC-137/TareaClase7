import type { ClimaData } from '../types/Clima';

const API_KEY = 'fde01699a5e1e0eb1c5418507b337620'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export async function obtenerClima(ciudad: string): Promise<ClimaData | null> {
  try {
    const res = await fetch(`${BASE_URL}/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`);
    if (!res.ok) return null;
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error al obtener el clima:', error);
    return null;
  }
}