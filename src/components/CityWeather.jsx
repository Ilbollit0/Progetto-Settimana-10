import { Container, Row, Col, Alert } from 'react-bootstrap';
import { useParams, Link } from 'react-router';
import { useFetch } from '../modules/useFetch';
import { currentWeatherUrl, isValidCoords } from '../modules/weatherApi';
import CurrentWeather from './CurrentWeather';
import FetchSpinner from './common/FetchSpinner';
import FetchError from './common/FetchError';

// Pagina di dettaglio: legge le coordinate dall'URL e scarica il meteo attuale
const CityWeather = () => {
	const { lat, lon } = useParams();
	const validCoords = isValidCoords(lat, lon);

	// Gli hook vanno chiamati sempre: con coordinate non valide passiamo null e la fetch non parte
	const { data: weather, isLoading, fetchError } = useFetch(
		validCoords ? currentWeatherUrl(lat, lon) : null,
	);

	return (
		<Container>
			<Row className='justify-content-center'>
				<Col md={10} lg={8}>
					<Link to='/' className='d-inline-block mb-3'>
						← Nuova ricerca
					</Link>

					{!validCoords && (
						<Alert variant='warning'>
							Le coordinate <code>{lat}, {lon}</code> non sono valide.{' '}
							<Link to='/'>Cerca una città</Link>
						</Alert>
					)}
					{isLoading && <FetchSpinner />}
					{fetchError && <FetchError error={fetchError} />}
					{weather && <CurrentWeather weather={weather} />}
				</Col>
			</Row>
		</Container>
	);
};

export default CityWeather;
