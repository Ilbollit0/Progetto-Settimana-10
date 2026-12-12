import { Container, Alert } from 'react-bootstrap';
import { useParams, Link } from 'react-router';

// Pagina di dettaglio provvisoria: i dati meteo arriveranno nel prossimo step
const CityWeather = () => {
	const { lat, lon } = useParams();

	return (
		<Container>
			<Alert variant='info'>
				Dettaglio meteo per le coordinate <strong>{lat}, {lon}</strong> in
				arrivo. <Link to='/'>Torna alla ricerca</Link>
			</Alert>
		</Container>
	);
};

export default CityWeather;
