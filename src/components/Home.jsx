import { useState, use } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { Link } from 'react-router';
import { FaLandmark } from 'react-icons/fa';
import { searchCities } from '../modules/weatherApi';
import { FavoritesContext } from '../modules/FavoritesContext';
import { LANDMARKS } from '../modules/landmarks';
import { cityPath } from '../modules/cityLink';
import SearchForm from './SearchForm';
import CityResults from './CityResults';
import FavoritesGrid from './FavoritesGrid';
import WeatherScene from './WeatherScene';
import Skyline from './Skyline';
import FetchSpinner from './common/FetchSpinner';
import FetchError from './common/FetchError';

// Landing page: scena animata, ricerca, città da esplorare e preferiti
const Home = () => {
	const [cities, setCities] = useState([]);
	const [lastQuery, setLastQuery] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const [fetchError, setFetchError] = useState(null);
	const { favorites } = use(FavoritesContext);

	// Cielo della landing: giorno o notte in base all'ora del dispositivo dell'utente.
	// Calcolato una volta sola, al primo render.
	const [isDay] = useState(() => {
		const hour = new Date().getHours();
		return hour >= 7 && hour < 18;
	});

	// Chiamata solo al submit del form
	const handleSearch = async (query) => {
		setIsLoading(true);
		setFetchError(null);
		setLastQuery(query);
		try {
			setCities(await searchCities(query));
		} catch (err) {
			setFetchError(err.message);
			setCities([]);
		} finally {
			setIsLoading(false);
		}
	};

	const notFound = lastQuery && !isLoading && !fetchError && cities.length === 0;

	return (
		<Container>
			{/* Sfondo: poche nuvole di giorno, cielo stellato di notte, con tutti i monumenti */}
			<WeatherScene iconCode={isDay ? '02d' : '01n'}>
				<Skyline isDay={isDay} panorama />
			</WeatherScene>

			{/* Hero: titolo e ricerca. Mobile first: colonna piena, poi più stretta e centrata */}
			<Row className='justify-content-center'>
				<Col md={9} lg={7} xl={6}>
					<div className='text-center hero py-4 py-md-5'>
						<h1 className='display-5 fw-bold'>Che tempo fa nel mondo?</h1>
						<p className='lead mb-4'>
							Cerca una città e scopri meteo attuale, prossimi giorni e qualità dell'aria.
						</p>
					</div>

					<SearchForm onSearch={handleSearch} isLoading={isLoading} />

					<div className='mt-3'>
						{isLoading && <FetchSpinner />}
						{fetchError && <FetchError error={fetchError} />}
						{notFound && (
							<Alert variant='warning'>
								Nessuna città trovata per <strong>{lastQuery}</strong>. Controlla
								il nome e riprova.
							</Alert>
						)}
						{!isLoading && cities.length > 0 && <CityResults cities={cities} />}
					</div>

					{/* Scorciatoie verso le città che hanno il monumento disegnato */}
					<section className='mt-4 text-center'>
						<h2 className='h6 text-body-secondary mb-2 d-flex align-items-center justify-content-center gap-2'>
							<FaLandmark aria-hidden='true' />
							Città da esplorare
						</h2>
						<div className='d-flex flex-wrap justify-content-center gap-2'>
							{LANDMARKS.map((landmark) => (
								<Link
									key={landmark.id}
									to={cityPath(landmark.lat, landmark.lon, landmark.city)}
									className='btn btn-sm btn-outline-secondary rounded-pill glass'
									title={landmark.monument}
								>
									{landmark.city}
								</Link>
							))}
						</div>
					</section>
				</Col>
			</Row>

			{/* Card con il meteo delle città salvate (solo se ce ne sono), a tutta larghezza */}
			{favorites.length > 0 && (
				<section className='mt-5'>
					<h2 className='h4 mb-3'>Le tue città</h2>
					<FavoritesGrid />
				</section>
			)}

			{/* Spazio vuoto in fondo: scorrendo fino alla fine si vede tutto il panorama */}
			<div className='skyline-spacer' aria-hidden='true' />
		</Container>
	);
};

export default Home;
