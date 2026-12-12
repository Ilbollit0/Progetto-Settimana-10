import { use } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { Link } from 'react-router';
import { FavoritesContext } from '../modules/FavoritesContext';
import FavoritesList from './FavoritesList';

// Pagina /preferiti
const Favorites = () => {
	const { favorites } = use(FavoritesContext);

	return (
		<Container>
			<Row className='justify-content-center'>
				<Col md={8} lg={6}>
					<h1 className='h2 mb-3'>Le tue città preferite</h1>
					{favorites.length === 0 ? (
						<Alert variant='info'>
							Non hai ancora città preferite. <Link to='/'>Cerca una città</Link> e
							aggiungila con la stellina.
						</Alert>
					) : (
						<FavoritesList />
					)}
				</Col>
			</Row>
		</Container>
	);
};

export default Favorites;
