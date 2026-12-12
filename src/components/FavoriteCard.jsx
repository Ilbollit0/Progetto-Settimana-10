import { use } from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router';
import { FaStar, FaTimes } from 'react-icons/fa';
import { FavoritesContext } from '../modules/FavoritesContext';
import { useFetch } from '../modules/useFetch';
import { currentWeatherUrl } from '../modules/weatherApi';
import { cityPath } from '../modules/cityLink';
import { formatTemp } from '../modules/format';
import WeatherIcon from './WeatherIcon';
import WeatherDetails from './WeatherDetails';
import FetchSpinner from './common/FetchSpinner';
import FetchError from './common/FetchError';

// Card di una città preferita con il suo meteo attuale.
// Ogni card fa la propria fetch, quindi le card si caricano in modo indipendente.
const FavoriteCard = ({ favorite }) => {
	const { removeFavorite } = use(FavoritesContext);
	const { data: weather, isLoading, fetchError } = useFetch(
		currentWeatherUrl(favorite.lat, favorite.lon),
	);
	const condition = weather?.weather[0];

	return (
		<Card className='shadow-sm h-100 favorite-card'>
			<Card.Body className='d-flex flex-column gap-2'>
				<div className='d-flex align-items-start gap-2'>
					<FaStar className='text-warning flex-shrink-0 mt-1' aria-hidden='true' />
					<Card.Title as='h3' className='h5 mb-0 flex-grow-1'>
						{/* stretched-link: tutta la card diventa cliccabile */}
						<Link
							to={cityPath(favorite.lat, favorite.lon, favorite.name)}
							className='stretched-link text-reset text-decoration-none'
						>
							{favorite.name}
						</Link>
						<span className='text-body-secondary fw-normal'> ({favorite.country})</span>
					</Card.Title>
					{/* position-relative + z-1: il bottone resta cliccabile sopra lo stretched-link */}
					<Button
						variant='outline-danger'
						size='sm'
						className='position-relative z-1'
						onClick={() => removeFavorite(favorite.id)}
						aria-label={`Rimuovi ${favorite.name} dai preferiti`}
					>
						<FaTimes aria-hidden='true' />
					</Button>
				</div>

				{isLoading && <FetchSpinner />}
				{fetchError && <FetchError error={fetchError} />}
				{weather && (
					<>
						<div className='d-flex align-items-center gap-2'>
							<WeatherIcon code={condition.icon} size={64} label={condition.description} />
							<div>
								<div className='display-6 fw-bold lh-1'>{formatTemp(weather.main.temp)}</div>
								<div className='first-upper'>{condition.description}</div>
								<div className='small text-body-secondary'>
									Min {formatTemp(weather.main.temp_min)} · Max {formatTemp(weather.main.temp_max)}
								</div>
							</div>
						</div>
						<WeatherDetails weather={weather} compact />
					</>
				)}
			</Card.Body>
		</Card>
	);
};

export default FavoriteCard;
