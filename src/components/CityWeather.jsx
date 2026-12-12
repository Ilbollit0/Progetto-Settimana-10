import { lazy, Suspense, useState } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { useParams, useSearchParams, Link } from 'react-router';
import { useFetch } from '../modules/useFetch';
import { currentWeatherUrl, forecastUrl, airPollutionUrl, isValidCoords } from '../modules/weatherApi';
import { groupForecastByDay, getHourlyTemps, getDayTemps } from '../modules/forecast';
import { formatDay } from '../modules/format';
import CurrentWeather from './CurrentWeather';
import DailyForecast from './DailyForecast';
import FavoriteButton from './FavoriteButton';
import AirQuality from './AirQuality';
import WeatherScene from './WeatherScene';
import Skyline from './Skyline';
import { findLandmark } from '../modules/landmarks';
import FetchSpinner from './common/FetchSpinner';
import FetchError from './common/FetchError';

// Il grafico usa Recharts, che pesa molto: con lazy() il suo codice viene
// scaricato in un file separato solo quando il grafico deve comparire.
const TemperatureChart = lazy(() => import('./TemperatureChart'));

// Pagina di dettaglio: legge le coordinate dall'URL e scarica meteo attuale e previsioni
const CityWeather = () => {
	const { lat, lon } = useParams();
	const [searchParams] = useSearchParams();
	const validCoords = isValidCoords(lat, lon);

	// Gli hook vanno chiamati sempre: con coordinate non valide passiamo null e la fetch non parte
	const current = useFetch(validCoords ? currentWeatherUrl(lat, lon) : null);
	const forecast = useFetch(validCoords ? forecastUrl(lat, lon) : null);
	const air = useFetch(validCoords ? airPollutionUrl(lat, lon) : null);

	// Giorno selezionato nelle previsioni. Lo salviamo insieme alle coordinate:
	// se si passa a un'altra città la selezione non vale più e si torna alle 24 ore.
	const [selection, setSelection] = useState({ coords: null, date: null });
	const coords = `${lat},${lon}`;
	const selectedDate = selection.coords === coords ? selection.date : null;

	// Clic su un giorno: lo seleziona, oppure lo deseleziona se era già selezionato
	const selectDay = (date) => {
		setSelection({ coords, date: date === selectedDate ? null : date });
	};

	// Nome scelto nella ricerca (?nome=...), altrimenti quello restituito dall'API
	const cityName = searchParams.get('nome') || current.data?.name;

	const days = forecast.data
		? groupForecastByDay(forecast.data.list, forecast.data.city.timezone)
		: [];
	// Dati del grafico: il giorno selezionato oppure le prossime 24 ore
	const chartData = !forecast.data
		? []
		: selectedDate
			? getDayTemps(forecast.data.list, forecast.data.city.timezone, selectedDate)
			: getHourlyTemps(forecast.data.list, forecast.data.city.timezone);
	const chartTitle = selectedDate
		? `Temperatura di ${formatDay(selectedDate)}`
		: 'Temperatura nelle prossime 24 ore';

	return (
		<Container>
			{/* Sfondo animato in base al meteo attuale della città */}
			{current.data && (
				<WeatherScene iconCode={current.data.weather[0].icon} temp={current.data.main.temp}>
					{/* Skyline con il monumento della città (se è tra quelle disegnate) */}
					<Skyline
						landmarkId={findLandmark(lat, lon)?.id ?? null}
						isDay={!current.data.weather[0].icon.endsWith('n')}
					/>
				</WeatherScene>
			)}
			{/* Da xl in su le card stanno a sinistra: a destra resta il cielo con il monumento */}
			<Row className='justify-content-center justify-content-xl-start'>
				<Col md={10} lg={8} xl={7}>
					{/* Barra in alto: torna alla ricerca a sinistra, stellina dei preferiti a destra */}
					<div className='detail-topbar rounded-pill px-3 py-2 d-flex justify-content-between align-items-center mb-3 gap-2'>
						<Link to='/'>← Nuova ricerca</Link>
						{current.data && (
							<FavoriteButton
								city={{
									lat,
									lon,
									name: cityName,
									country: current.data.sys.country,
								}}
							/>
						)}
					</div>

					{!validCoords && (
						<Alert variant='warning'>
							Le coordinate <code>{lat}, {lon}</code> non sono valide.{' '}
							<Link to='/'>Cerca una città</Link>
						</Alert>
					)}

					{/* Meteo attuale */}
					{current.isLoading && <FetchSpinner />}
					{current.fetchError && <FetchError error={current.fetchError} />}
					{current.data && <CurrentWeather weather={current.data} cityName={cityName} />}

					{/* Qualità dell'aria */}
					<div className='mt-3'>
						{air.isLoading && <FetchSpinner />}
						{air.fetchError && <FetchError error={air.fetchError} />}
						{air.data?.list?.length > 0 && <AirQuality air={air.data} />}
					</div>

					{/* Grafico delle prossime 24 ore e previsioni dei prossimi giorni */}
					<div className='mt-3 d-flex flex-column gap-3'>
						{forecast.isLoading && <FetchSpinner />}
						{forecast.fetchError && <FetchError error={forecast.fetchError} />}
						{chartData.length > 0 && (
							// Suspense mostra lo spinner finché il codice del grafico non è arrivato
							<Suspense fallback={<FetchSpinner />}>
								<TemperatureChart
									data={chartData}
									title={chartTitle}
									onReset={selectedDate ? () => selectDay(selectedDate) : null}
									sun={
										current.data && {
											sunrise: current.data.sys.sunrise,
											sunset: current.data.sys.sunset,
											timezone: current.data.timezone,
										}
									}
								/>
							</Suspense>
						)}
						{days.length > 0 && (
							<DailyForecast days={days} selectedDate={selectedDate} onSelectDay={selectDay} />
						)}
					</div>
				</Col>
			</Row>

			{/* Spazio vuoto in fondo: scorrendo fino alla fine si vede tutto lo skyline */}
			{current.data && <div className='skyline-spacer' aria-hidden='true' />}
		</Container>
	);
};

export default CityWeather;
