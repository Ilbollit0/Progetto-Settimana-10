import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link, NavLink } from 'react-router';
import { WiDaySunny } from 'react-icons/wi';

const CustomNavbar = () => {
	return (
		// Mobile first: sotto md il menu è chiuso nell'hamburger
		<Navbar bg='dark' data-bs-theme='dark' expand='md'>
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
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default CustomNavbar;
