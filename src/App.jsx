import { Routes, Route } from 'react-router';
import Layout from './components/Layout';
import Home from './components/Home';
import NotFound from './components/NotFound';

function App() {
	return (
		<Routes>
			<Route path='/' element={<Layout />}>
				<Route index element={<Home />} />
				{/* Qualsiasi percorso non previsto mostra l'alert 404 */}
				<Route path='*' element={<NotFound />} />
			</Route>
		</Routes>
	);
}

export default App;
