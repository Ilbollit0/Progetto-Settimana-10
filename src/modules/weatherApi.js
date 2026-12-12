// Funzioni per chiamare le API gratuite di OpenWeatherMap
const API_KEY = import.meta.env.VITE_OWM_API_KEY;
const GEO_URL = 'https://api.openweathermap.org/geo/1.0/direct';

// Geocoding: dal nome della città alle coordinate (max 5 risultati).
// Se la città non esiste l'API risponde 200 con un array vuoto.
export const searchCities = async (query) => {
	const url = `${GEO_URL}?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`;
	const response = await fetch(url);
	if (!response.ok)
		throw new Error(`Errore fetch ${response.status}: ${await response.text()}`);
	return response.json();
};
