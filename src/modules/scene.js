// Dal codice icona di OpenWeatherMap (es. "01d", "10n") al tipo di scena da disegnare.
// Le prime due cifre indicano il meteo, la lettera finale il giorno (d) o la notte (n).
// Documentazione: https://openweathermap.org/weather-conditions
const TYPES = {
	'01': 'clear', // sereno
	'02': 'few-clouds', // poco nuvoloso
	'03': 'clouds', // nubi sparse
	'04': 'clouds', // coperto
	'09': 'rain', // rovesci
	'10': 'rain', // pioggia
	'11': 'storm', // temporale
	'13': 'snow', // neve
	'50': 'fog', // nebbia
};

// Scene con il cielo chiaro: il vetro delle card va scurito per leggere bene i testi
const LIGHT_SCENES = ['clear-day', 'few-clouds-day', 'clouds-day', 'snow-day', 'fog-day'];

export const getScene = (iconCode, temp) => {
	const type = TYPES[iconCode?.slice(0, 2)] ?? 'clear';
	const isDay = !iconCode?.endsWith('n');
	const name = `${type}-${isDay ? 'day' : 'night'}`;
	return {
		type,
		isDay,
		name,
		isLight: LIGHT_SCENES.includes(name),
		// Velo colorato in base alla temperatura
		tint: temp >= 30 ? 'hot' : temp <= 0 ? 'frost' : null,
	};
};

// Numero "casuale" ma sempre uguale per lo stesso indice: le gocce e i fiocchi
// restano nella stessa posizione a ogni render (Math.random() li sposterebbe ogni volta).
export const pseudoRandom = (index, seed = 1) => {
	const x = Math.sin(index * 12.9898 + seed * 78.233) * 43758.5453;
	return x - Math.floor(x);
};
