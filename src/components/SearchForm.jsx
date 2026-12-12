import { Form, InputGroup, Button } from 'react-bootstrap';
import { FaSearch } from 'react-icons/fa';

// La ricerca parte solo al submit: l'input non è controllato e non ha onChange,
// il valore viene letto dal form con FormData quando l'utente invia.
const SearchForm = ({ onSearch, isLoading }) => {
	const handleSubmit = (e) => {
		e.preventDefault();
		const city = new FormData(e.currentTarget).get('city').trim();
		if (city) onSearch(city);
	};

	return (
		<Form onSubmit={handleSubmit} role='search'>
			<Form.Label htmlFor='city' className='visually-hidden'>
				Nome della città
			</Form.Label>
			<InputGroup size='lg'>
				<Form.Control
					id='city'
					name='city'
					type='search'
					placeholder='Cerca una città, es. Roma'
					required
					autoComplete='off'
				/>
				<Button type='submit' variant='primary' disabled={isLoading}>
					<FaSearch aria-hidden='true' />
					<span className='visually-hidden'>Cerca</span>
				</Button>
			</InputGroup>
		</Form>
	);
};

export default SearchForm;
