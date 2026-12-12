import { useState } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { searchCities } from '../modules/weatherApi';
import SearchForm from './SearchForm';
import CityResults from './CityResults';
import FetchSpinner from './common/FetchSpinner';
import FetchError from './common/FetchError';

const Home = () => {
	const [cities, setCities] = useState([]);
	const [lastQuery, setLastQuery] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const [fetchError, setFetchError] = useState(null);

	// Chiamata solo al submit del form
	const handleSearch = async (query) => {
		setIsLoading(true);
		setFetchError(null);
		setLastQuery(query);
		try {
			setCities(await searchCities(query));
		} catch (err) {
			setFetchError(err.message);
			setCities([]);
		} finally {
			setIsLoading(false);
		}
	};

	const notFound = lastQuery && !isLoading && !fetchError && cities.length === 0;

	return (
		<Container>
			{/* Mobile first: colonna piena, poi più stretta e centrata su schermi grandi */}
			<Row className='justify-content-center'>
				<Col md={8} lg={6}>
					<div className='text-center mb-4'>
						<h1>App Meteo</h1>
						<p className='lead'>Controlla il meteo delle città di tutto il mondo.</p>
					</div>

					<SearchForm onSearch={handleSearch} isLoading={isLoading} />

					<div className='mt-3'>
						{isLoading && <FetchSpinner />}
						{fetchError && <FetchError error={fetchError} />}
						{notFound && (
							<Alert variant='warning'>
								Nessuna città trovata per <strong>{lastQuery}</strong>. Controlla
								il nome e riprova.
							</Alert>
						)}
						{!isLoading && cities.length > 0 && <CityResults cities={cities} />}
					</div>
				</Col>
			</Row>
		</Container>
	);
};

export default Home;
