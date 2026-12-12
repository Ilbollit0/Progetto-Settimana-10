import { Container, Alert, Button } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router';
import { MdErrorOutline } from 'react-icons/md';
import WeatherScene from './WeatherScene';
import Skyline from './Skyline';

const NotFound = () => {
	const navigate = useNavigate();
	const location = useLocation();

	return (
		<Container>
			{/* Scena a tema: nebbia di notte, come quando ci si perde */}
			<WeatherScene iconCode='50n'>
				<Skyline isDay={false} />
			</WeatherScene>
			<Alert variant='danger' className='text-center'>
				<Alert.Heading className='d-flex align-items-center justify-content-center gap-2'>
					<MdErrorOutline aria-hidden='true' />
					Errore 404
				</Alert.Heading>
				<p>
					La pagina <code>{location.pathname}</code> non esiste!
				</p>
				{/* Mobile first: bottoni impilati a tutta larghezza, affiancati da sm in su */}
				<div className='d-grid gap-2 d-sm-flex justify-content-sm-center'>
					<Button variant='primary' onClick={() => navigate('/')}>
						Torna alla home
					</Button>
					<Button variant='outline-secondary' onClick={() => navigate(-1)}>
						Indietro
					</Button>
				</div>
			</Alert>
		</Container>
	);
};

export default NotFound;
