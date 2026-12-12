import { ListGroup } from 'react-bootstrap';
import { Link } from 'react-router';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { cityPath } from '../modules/cityLink';

// Elenco delle città trovate: l'utente sceglie quella giusta
// (es. "Paris" esiste in Francia ma anche negli USA)
const CityResults = ({ cities }) => {
	return (
		<ListGroup>
			{cities.map((city, index) => {
				// Nome in italiano se disponibile (es. "Parigi")
				const name = city.local_names?.it ?? city.name;
				return (
				<ListGroup.Item
					key={`${city.lat}-${city.lon}-${index}`}
					action
					as={Link}
					to={cityPath(city.lat, city.lon, name)}
					className='d-flex align-items-center gap-2'
				>
					<FaMapMarkerAlt className='text-primary flex-shrink-0' aria-hidden='true' />
					<span>
						<strong>{name}</strong>
						<span className='text-body-secondary'>
							{city.state ? `, ${city.state}` : ''} ({city.country})
						</span>
					</span>
				</ListGroup.Item>
				);
			})}
		</ListGroup>
	);
};

export default CityResults;
