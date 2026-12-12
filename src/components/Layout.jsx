import { useState, useEffect } from 'react';
import { Outlet } from 'react-router';
import { FavoritesContext } from '../modules/FavoritesContext';
import { loadFavorites, saveFavorites, cityId } from '../modules/favoritesStorage';
import CustomNavbar from './CustomNavbar';
import Footer from './Footer';

const Layout = () => {
	// Lo stato dei preferiti vive qui, nel componente che avvolge tutta l'app.
	// La funzione passata a useState legge il localStorage solo al primo render.
	const [favorites, setFavorites] = useState(loadFavorites);

	// Ogni volta che i preferiti cambiano li salviamo nel localStorage
	useEffect(() => {
		saveFavorites(favorites);
	}, [favorites]);

	const isFavorite = (lat, lon) => favorites.some((fav) => fav.id === cityId(lat, lon));

	const removeFavorite = (id) => {
		setFavorites((prev) => prev.filter((fav) => fav.id !== id));
	};

	// city = { lat, lon, name, country }
	const toggleFavorite = (city) => {
		const id = cityId(city.lat, city.lon);
		setFavorites((prev) =>
			prev.some((fav) => fav.id === id)
				? prev.filter((fav) => fav.id !== id)
				: [...prev, { ...city, id }],
		);
	};

	return (
		// Il Provider rende i preferiti disponibili a tutti i componenti figli
		<FavoritesContext value={{ favorites, isFavorite, toggleFavorite, removeFavorite }}>
			<div className='d-flex flex-column min-vh-100'>
				<CustomNavbar />
				<main className='flex-grow-1 py-4'>
					{/* Qui viene renderizzata la pagina della rotta corrente */}
					<Outlet />
				</main>
				<Footer />
			</div>
		</FavoritesContext>
	);
};

export default Layout;
