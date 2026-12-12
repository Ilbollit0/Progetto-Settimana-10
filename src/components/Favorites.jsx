import { use } from 'react';
import { Container, Alert } from 'react-bootstrap';
import { Link } from 'react-router';
import { FavoritesContext } from '../modules/FavoritesContext';
import FavoritesGrid from './FavoritesGrid';

// Pagina /preferiti
const Favorites = () => {
	const { favorites } = use(FavoritesContext);

	return (
		<Container>
			<h1 className='h2 mb-3'>Le tue città preferite</h1>
			{favorites.length === 0 ? (
				<Alert variant='info'>
					Non hai ancora città preferite. <Link to='/'>Cerca una città</Link> e
					aggiungila con la stellina.
				</Alert>
			) : (
				<FavoritesGrid />
			)}
		</Container>
	);
};

export default Favorites;
