import { use } from 'react';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { Link, NavLink } from 'react-router';
import { WiDaySunny } from 'react-icons/wi';
import { FaStar } from 'react-icons/fa';
import { FavoritesContext } from '../modules/FavoritesContext';

const CustomNavbar = () => {
	const { favorites } = use(FavoritesContext);

	return (
		// Mobile first: sotto md il menu è chiuso nell'hamburger
		<Navbar expand='md' sticky='top' className='navbar-glass'>
			<Container>
				<Navbar.Brand as={Link} to='/' className='d-flex align-items-center gap-1'>
					<WiDaySunny size={32} aria-hidden='true' />
					App Meteo
				</Navbar.Brand>
				<Navbar.Toggle aria-controls='main-nav' />
				<Navbar.Collapse id='main-nav'>
					<Nav className='ms-auto'>
						<Nav.Link as={NavLink} to='/' end>
							Home
						</Nav.Link>
						<Nav.Link as={NavLink} to='/preferiti' className='d-flex align-items-center gap-1'>
							<FaStar aria-hidden='true' />
							Preferiti
							<Badge bg='warning' text='dark' pill>
								{favorites.length}
							</Badge>
						</Nav.Link>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default CustomNavbar;
