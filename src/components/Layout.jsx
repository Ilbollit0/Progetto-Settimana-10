import { Outlet } from 'react-router';
import CustomNavbar from './CustomNavbar';
import Footer from './Footer';

const Layout = () => {
	return (
		<div className='d-flex flex-column min-vh-100'>
			<CustomNavbar />
			<main className='flex-grow-1 py-4'>
				{/* Qui viene renderizzata la pagina della rotta corrente */}
				<Outlet />
			</main>
			<Footer />
		</div>
	);
};

export default Layout;
