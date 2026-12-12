import { use } from 'react';
import { Row, Col } from 'react-bootstrap';
import { FavoritesContext } from '../modules/FavoritesContext';
import FavoriteCard from './FavoriteCard';

// Griglia di card delle città preferite.
// Mobile first: 1 card per riga su smartphone, 2 da md, 3 da xl.
const FavoritesGrid = () => {
	const { favorites } = use(FavoritesContext);

	return (
		<Row xs={1} md={2} xl={3} className='g-3'>
			{favorites.map((fav) => (
				<Col key={fav.id}>
					<FavoriteCard favorite={fav} />
				</Col>
			))}
		</Row>
	);
};

export default FavoritesGrid;
