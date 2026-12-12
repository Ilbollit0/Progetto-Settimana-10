// Funzioni per chiamare le API gratuite di OpenWeatherMap
const API_KEY = import.meta.env.VITE_OWM_API_KEY;
const GEO_URL = 'https://api.openweathermap.org/geo/1.0/direct';
const WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';
const AIR_URL = 'https://api.openweathermap.org/data/2.5/air_pollution';

// Geocoding: dal nome della città alle coordinate (max 5 risultati).
// Se la città non esiste l'API risponde 200 con un array vuoto.
export const searchCities = async (query) => {
	const url = `${GEO_URL}?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`;
	const response = await fetch(url);
	if (!response.ok)
		throw new Error(`Errore fetch ${response.status}: ${await response.text()}`);
	return response.json();
};

// Current Weather: URL del meteo attuale (gradi Celsius, descrizioni in italiano)
export const currentWeatherUrl = (lat, lon) =>
	`${WEATHER_URL}?lat=${lat}&lon=${lon}&units=metric&lang=it&appid=${API_KEY}`;

// 5 Day / 3 Hour Forecast: 40 previsioni, una ogni 3 ore, per i prossimi 5 giorni
export const forecastUrl = (lat, lon) =>
	`${FORECAST_URL}?lat=${lat}&lon=${lon}&units=metric&lang=it&appid=${API_KEY}`;

// Air Pollution: indice di qualità dell'aria (1-5) e concentrazione degli inquinanti
export const airPollutionUrl = (lat, lon) =>
	`${AIR_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}`;

// Controlla che lat/lon presi dall'URL siano numeri validi
export const isValidCoords = (lat, lon) => {
	const la = Number(lat);
	const lo = Number(lon);
	return (
		lat !== '' && lon !== '' &&
		Number.isFinite(la) && Number.isFinite(lo) &&
		la >= -90 && la <= 90 && lo >= -180 && lo <= 180
	);
};
