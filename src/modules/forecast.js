// Trasforma le 40 previsioni ogni 3 ore dell'API Forecast in un riepilogo per giorno.

// Data locale della città in formato "YYYY-MM-DD".
// Sommiamo il timezone (secondi da UTC) e leggiamo la data in UTC.
export const localDateKey = (unixSeconds, timezone) =>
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

// Trasforma una previsione nel punto del grafico: ora locale, temperatura, descrizione.
// ts (orario Unix in secondi) serve per posizionare il punto sull'asse del tempo.
const toChartPoint = (item, timezone) => ({
		ts: item.dt,
		time: new Date((item.dt + timezone) * 1000).toLocaleTimeString('it-IT', {
			hour: '2-digit',
			minute: '2-digit',
			timeZone: 'UTC',
		}),
		temp: Math.round(item.main.temp),
		description: item.weather[0].description,
});

// Dati per il grafico: le prossime `count` previsioni (8 × 3 ore = 24 ore)
export const getHourlyTemps = (list, timezone, count = 8) =>
	list.slice(0, count).map((item) => toChartPoint(item, timezone));

// Dati per il grafico di un giorno scelto ("YYYY-MM-DD", data locale della città)
export const getDayTemps = (list, timezone, dateKey) =>
	list
		.filter((item) => localDateKey(item.dt, timezone) === dateKey)
		.map((item) => toChartPoint(item, timezone));

// Albe e tramonti che cadono nell'intervallo del grafico (da `from` a `to`, secondi Unix).
// L'API Current Weather dà alba e tramonto di oggi: per i giorni dopo aggiungiamo
// 24 ore alla volta (l'orario reale cambia di pochi minuti al giorno, approssimazione accettabile).
const DAY = 24 * 60 * 60;
export const getSunEvents = (sunrise, sunset, from, to) => {
	const events = [];
	for (let day = -1; day <= 6; day++) {
		events.push({ ts: sunrise + day * DAY, type: 'sunrise' });
		events.push({ ts: sunset + day * DAY, type: 'sunset' });
	}
	return events.filter((event) => event.ts >= from && event.ts <= to).sort((a, b) => a.ts - b.ts);
};
