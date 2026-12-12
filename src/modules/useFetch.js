import { useState, useEffect } from 'react';

// Hook riutilizzabile: scarica i dati da fetchUrl ogni volta che l'URL cambia.
// Se fetchUrl è null non fa nulla. AbortController annulla la richiesta
// se il componente viene smontato o l'URL cambia prima della risposta.
export const useFetch = (fetchUrl) => {
	const [data, setData] = useState(null);
	const [isLoading, setIsLoading] = useState(false);
	const [fetchError, setFetchError] = useState(null);

	useEffect(() => {
		if (!fetchUrl) return;
		const controller = new AbortController();

		const loadData = async () => {
			setIsLoading(true);
			setFetchError(null);
			setData(null);
			try {
				const response = await fetch(fetchUrl, { signal: controller.signal });
				if (!response.ok)
					throw new Error(`Errore fetch ${response.status}: ${await response.text()}`);
				setData(await response.json());
			} catch (err) {
				if (err.name !== 'AbortError') setFetchError(err.message);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		};
		loadData();
		return () => controller.abort();
	}, [fetchUrl]);

	return { data, isLoading, fetchError };
};
