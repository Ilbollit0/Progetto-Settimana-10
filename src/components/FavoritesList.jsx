import { use } from 'react';
import { ListGroup, Button } from 'react-bootstrap';
import { Link } from 'react-router';
import { FaStar, FaTimes } from 'react-icons/fa';
import { FavoritesContext } from '../modules/FavoritesContext';

// Elenco delle città preferite: clic sul nome per il meteo, X per rimuoverla
const FavoritesList = () => {
	const { favorites, removeFavorite } = use(FavoritesContext);

	return (
		<ListGroup>
			{favorites.map((fav) => (
				<ListGroup.Item key={fav.id} className='d-flex align-items-center gap-2'>
					<FaStar className='text-warning flex-shrink-0' aria-hidden='true' />
					<Link to={`/meteo/${fav.lat}/${fav.lon}`} className='flex-grow-1 text-decoration-none'>
						<strong>{fav.name}</strong>
						<span className='text-body-secondary'> ({fav.country})</span>
					</Link>
					<Button
						variant='outline-danger'
						size='sm'
						onClick={() => removeFavorite(fav.id)}
						aria-label={`Rimuovi ${fav.name} dai preferiti`}
					>
						<FaTimes aria-hidden='true' />
					</Button>
				</ListGroup.Item>
			))}
		</ListGroup>
	);
};

export default FavoritesList;
