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

// Direzione del vento: gradi (0 = nord, 90 = est...) → punto cardinale in italiano.
// 8 settori da 45°: aggiungiamo 22.5 per centrare ogni settore sulla sua direzione.
const DIRECTIONS = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
export const formatWindDirection = (deg) =>
	deg === undefined ? '' : DIRECTIONS[Math.floor(((deg + 22.5) % 360) / 45)];

// Visibilità: l'API la dà in metri (massimo 10000) → km
export const formatVisibility = (meters) =>
	meters === undefined ? 'n.d.' : `${(meters / 1000).toLocaleString('it-IT', { maximumFractionDigits: 1 })} km`;

// Fuso orario: secondi da UTC → "UTC+1", "UTC+5:30", "UTC-5"
export const formatUtcOffset = (timezone) => {
	const sign = timezone >= 0 ? '+' : '-';
	const hours = Math.floor(Math.abs(timezone) / 3600);
	const minutes = Math.round((Math.abs(timezone) % 3600) / 60);
	return `UTC${sign}${hours}${minutes ? `:${String(minutes).padStart(2, '0')}` : ''}`;
};

// Differenza tra l'ora della città e quella del dispositivo dell'utente: "+10 ore", "-1 ora", "+4 h 45 min", "stessa ora"
export const formatTimeDifference = (timezone) => {
	// getTimezoneOffset() è in minuti e ha il segno invertito (Italia d'inverno = -60)
	const userOffset = -new Date().getTimezoneOffset() * 60;
	const diff = timezone - userOffset;
	if (diff === 0) return 'stessa ora';
	const sign = diff > 0 ? '+' : '-';
	const hours = Math.floor(Math.abs(diff) / 3600);
	const minutes = Math.round((Math.abs(diff) % 3600) / 60);
	// Fusi con mezz'ora o tre quarti d'ora (India, Nepal...): "+4 h 45 min"
	if (minutes) return `${sign}${hours} h ${minutes} min rispetto a te`;
	return `${sign}${hours} ${hours === 1 ? 'ora' : 'ore'} rispetto a te`;
};
