import { lazy, Suspense } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { useParams, Link } from 'react-router';
import { useFetch } from '../modules/useFetch';
import { currentWeatherUrl, forecastUrl, isValidCoords } from '../modules/weatherApi';
import { groupForecastByDay, getHourlyTemps } from '../modules/forecast';
import CurrentWeather from './CurrentWeather';
import DailyForecast from './DailyForecast';
import FavoriteButton from './FavoriteButton';
import FetchSpinner from './common/FetchSpinner';
import FetchError from './common/FetchError';

// Il grafico usa Recharts, che pesa molto: con lazy() il suo codice viene
// scaricato in un file separato solo quando il grafico deve comparire.
const TemperatureChart = lazy(() => import('./TemperatureChart'));

// Pagina di dettaglio: legge le coordinate dall'URL e scarica meteo attuale e previsioni
const CityWeather = () => {
	const { lat, lon } = useParams();
	const validCoords = isValidCoords(lat, lon);

	// Gli hook vanno chiamati sempre: con coordinate non valide passiamo null e la fetch non parte
	const current = useFetch(validCoords ? currentWeatherUrl(lat, lon) : null);
	const forecast = useFetch(validCoords ? forecastUrl(lat, lon) : null);

	const days = forecast.data
		? groupForecastByDay(forecast.data.list, forecast.data.city.timezone)
		: [];
	const hourlyTemps = forecast.data
		? getHourlyTemps(forecast.data.list, forecast.data.city.timezone)
		: [];

	return (
		<Container>
			<Row className='justify-content-center'>
				<Col md={10} lg={8}>
					{/* Barra in alto: torna alla ricerca a sinistra, stellina dei preferiti a destra */}
					<div className='d-flex justify-content-between align-items-center mb-3 gap-2'>
						<Link to='/'>← Nuova ricerca</Link>
						{current.data && (
							<FavoriteButton
								city={{
									lat,
									lon,
									name: current.data.name,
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
					{current.data && <CurrentWeather weather={current.data} />}

					{/* Grafico delle prossime 24 ore e previsioni dei prossimi giorni */}
					<div className='mt-3 d-flex flex-column gap-3'>
						{forecast.isLoading && <FetchSpinner />}
						{forecast.fetchError && <FetchError error={forecast.fetchError} />}
						{hourlyTemps.length > 0 && (
							// Suspense mostra lo spinner finché il codice del grafico non è arrivato
							<Suspense fallback={<FetchSpinner />}>
								<TemperatureChart data={hourlyTemps} />
							</Suspense>
						)}
						{days.length > 0 && <DailyForecast days={days} />}
					</div>
				</Col>
			</Row>
		</Container>
	);
};

export default CityWeather;
