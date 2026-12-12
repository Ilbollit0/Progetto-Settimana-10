// Salvataggio dei preferiti nel localStorage del browser
const STORAGE_KEY = 'meteo-preferiti';

export const loadFavorites = () => {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
		return Array.isArray(saved) ? saved : [];
	} catch {
		// Dato mancante o corrotto: si riparte da una lista vuota
		return [];
	}
};

export const saveFavorites = (favorites) => {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
};

// Id univoco di una città: le sue coordinate, come compaiono nell'URL /meteo/:lat/:lon
export const cityId = (lat, lon) => `${lat},${lon}`;
