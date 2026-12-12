import { Spinner } from 'react-bootstrap';

const FetchSpinner = () => {
	return (
		<div className='text-center py-3'>
			<Spinner animation='border' role='status'>
				<span className='visually-hidden'>Caricamento...</span>
			</Spinner>
		</div>
	);
};

export default FetchSpinner;
