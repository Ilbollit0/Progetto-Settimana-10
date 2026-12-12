// Formatta un orario Unix (secondi) nell'ora locale della città.
// timezone è lo scostamento in secondi da UTC restituito da OpenWeatherMap:
// lo sommiamo e formattiamo in UTC, così l'ora è quella della città
// e non quella del dispositivo dell'utente.
export const formatTime = (unixSeconds, timezone) =>
	new Date((unixSeconds + timezone) * 1000).toLocaleTimeString('it-IT', {
		hour: '2-digit',
		minute: '2-digit',
		timeZone: 'UTC',
	});

// Arrotonda la temperatura: 8.77 → "9°"
export const formatTemp = (temp) => `${Math.round(temp)}°`;

// "2026-12-13" → "sabato 13 dic"
export const formatDay = (dateKey) =>
	new Date(`${dateKey}T12:00:00Z`).toLocaleDateString('it-IT', {
		weekday: 'long',
		day: 'numeric',
		month: 'short',
		timeZone: 'UTC',
	});
