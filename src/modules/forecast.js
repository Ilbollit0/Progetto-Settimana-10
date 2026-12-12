// Trasforma le 40 previsioni ogni 3 ore dell'API Forecast in un riepilogo per giorno.

// Data locale della città in formato "YYYY-MM-DD".
// Sommiamo il timezone (secondi da UTC) e leggiamo la data in UTC.
const localDateKey = (unixSeconds, timezone) =>
	new Date((unixSeconds + timezone) * 1000).toISOString().slice(0, 10);

// Ora locale della città (0-23)
const localHour = (unixSeconds, timezone) =>
	new Date((unixSeconds + timezone) * 1000).getUTCHours();

// Previsioni ogni 3 ore → 8 fasce per un giorno completo
const SLOTS_PER_DAY = 8;

export const groupForecastByDay = (list, timezone) => {
	const today = localDateKey(Date.now() / 1000, timezone);
	const days = new Map();

	for (const item of list) {
		const key = localDateKey(item.dt, timezone);
		if (key === today) continue; // oggi lo mostra già la card del meteo attuale
		if (!days.has(key)) days.set(key, []);
		days.get(key).push(item);
	}

	return [...days.entries()].map(([date, items]) => {
		// Icona e descrizione: la fascia più vicina a mezzogiorno
		const midday = items.reduce((best, item) =>
			Math.abs(localHour(item.dt, timezone) - 12) <
			Math.abs(localHour(best.dt, timezone) - 12)
				? item
				: best,
		);
		return {
			date,
			min: Math.min(...items.map((item) => item.main.temp_min)),
			max: Math.max(...items.map((item) => item.main.temp_max)),
			// pop = probabilità di precipitazioni da 0 a 1
			pop: Math.max(...items.map((item) => item.pop ?? 0)),
			icon: midday.weather[0].icon,
			description: midday.weather[0].description,
			isPartial: items.length < SLOTS_PER_DAY,
		};
	});
};

// Dati per il grafico: le prossime `count` previsioni (8 × 3 ore = 24 ore),
// con l'ora locale della città e la temperatura arrotondata.
export const getHourlyTemps = (list, timezone, count = 8) =>
	list.slice(0, count).map((item) => ({
		time: new Date((item.dt + timezone) * 1000).toLocaleTimeString('it-IT', {
			hour: '2-digit',
			minute: '2-digit',
			timeZone: 'UTC',
		}),
		temp: Math.round(item.main.temp),
		description: item.weather[0].description,
	}));
