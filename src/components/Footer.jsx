import { Container } from 'react-bootstrap';

const Footer = () => {
	return (
		<Container
			as='footer'
			fluid
			className='bg-dark text-light text-center py-2 small'
		>
			App Meteo - dati forniti da OpenWeatherMap - &copy; FS0326
		</Container>
	);
};

export default Footer;
