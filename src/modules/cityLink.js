// Indirizzo della pagina di dettaglio di una città.
// Il nome scelto nella ricerca viaggia nell'URL (?nome=...): l'API Current Weather
// a volte restituisce nomi diversi (es. "Città di Sydney" invece di "Sydney").
export const cityPath = (lat, lon, name) =>
	`/meteo/${lat}/${lon}${name ? `?nome=${encodeURIComponent(name)}` : ''}`;
