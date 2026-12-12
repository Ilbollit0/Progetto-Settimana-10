import { Routes, Route } from 'react-router';
import Layout from './components/Layout';
import Home from './components/Home';
import CityWeather from './components/CityWeather';
import Favorites from './components/Favorites';
import NotFound from './components/NotFound';

function App() {
	return (
		<Routes>
			<Route path='/' element={<Layout />}>
				<Route index element={<Home />} />
				<Route path='meteo/:lat/:lon' element={<CityWeather />} />
				<Route path='preferiti' element={<Favorites />} />
				{/* Qualsiasi percorso non previsto mostra l'alert 404 */}
				<Route path='*' element={<NotFound />} />
			</Route>
		</Routes>
	);
}

export default App;
