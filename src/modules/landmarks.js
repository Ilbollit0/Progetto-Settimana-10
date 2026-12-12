// Città che hanno un monumento disegnato nello skyline (components/Monuments.jsx).
// La città viene riconosciuta dalle coordinate, non dal nome: così funziona
// anche se l'utente scrive "Rome" o "Roma", "London" o "Londra".
export const LANDMARKS = [
	{ id: 'colosseo', monument: 'Colosseo', city: 'Roma', lat: 41.8933, lon: 12.4829 },
	{ id: 'duomo-milano', monument: 'Duomo di Milano', city: 'Milano', lat: 45.4642, lon: 9.19 },
	{ id: 'torre-pisa', monument: 'Torre di Pisa', city: 'Pisa', lat: 43.7228, lon: 10.4017 },
	{ id: 'tour-eiffel', monument: 'Tour Eiffel', city: 'Parigi', lat: 48.8566, lon: 2.3522 },
	{ id: 'big-ben', monument: 'Big Ben', city: 'Londra', lat: 51.5074, lon: -0.1278 },
	{ id: 'statua-liberta', monument: 'Statua della Libertà', city: 'New York', lat: 40.7128, lon: -74.006 },
	{ id: 'opera-sydney', monument: 'Opera House', city: 'Sydney', lat: -33.8688, lon: 151.2093 },
	{ id: 'tokyo-tower', monument: 'Tokyo Tower', city: 'Tokyo', lat: 35.6762, lon: 139.6503 },
];

// Distanza in km tra due punti sulla Terra (formula dell'emisenoverso / haversine)
const distanceKm = (lat1, lon1, lat2, lon2) => {
	const toRad = (deg) => (deg * Math.PI) / 180;
	const dLat = toRad(lat2 - lat1);
	const dLon = toRad(lon2 - lon1);
	const a =
		Math.sin(dLat / 2) ** 2 +
		Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
	return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

// Monumento della città più vicina entro 40 km, oppure null
export const findLandmark = (lat, lon) => {
	const RADIUS_KM = 40;
	return (
		LANDMARKS.find(
			(landmark) => distanceKm(Number(lat), Number(lon), landmark.lat, landmark.lon) <= RADIUS_KM,
		) ?? null
	);
};
