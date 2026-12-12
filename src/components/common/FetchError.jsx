import { Alert } from 'react-bootstrap';

const FetchError = ({ error }) => {
	return <Alert variant='danger'>Errore: {error}</Alert>;
};

export default FetchError;
