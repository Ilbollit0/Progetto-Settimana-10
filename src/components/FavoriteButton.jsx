import { use } from 'react';
import { Button } from 'react-bootstrap';
import { FaStar, FaRegStar } from 'react-icons/fa';
import { FavoritesContext } from '../modules/FavoritesContext';

// Stellina per aggiungere o togliere la città dai preferiti.
// city = { lat, lon, name, country }
const FavoriteButton = ({ city }) => {
	const { isFavorite, toggleFavorite } = use(FavoritesContext);
	const saved = isFavorite(city.lat, city.lon);

	return (
		<Button
			variant={saved ? 'warning' : 'outline-warning'}
			size='sm'
			onClick={() => toggleFavorite(city)}
			aria-pressed={saved}
			className='d-flex align-items-center gap-1'
		>
			{saved ? <FaStar aria-hidden='true' /> : <FaRegStar aria-hidden='true' />}
			{saved ? 'Nei preferiti' : 'Aggiungi ai preferiti'}
		</Button>
	);
};

export default FavoriteButton;
