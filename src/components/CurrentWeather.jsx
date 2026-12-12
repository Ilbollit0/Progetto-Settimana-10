import { Card } from 'react-bootstrap';
import WeatherIcon from './WeatherIcon';
import WeatherDetails from './WeatherDetails';
import LocalClock from './LocalClock';
import { formatTemp, formatTime } from '../modules/format';

// Card con il meteo attuale. Riceve come prop la risposta dell'API Current Weather
// e il nome della città da mostrare (quello scelto nella ricerca, se c'è).
const CurrentWeather = ({ weather, cityName }) => {
	const { sys, main, timezone, dt } = weather;
	const condition = weather.weather[0];

	return (
		<Card className='shadow-sm'>
			<Card.Body>
				<div className='text-center'>
					<Card.Title as='h1' className='mb-0'>
						{cityName}, {sys.country}
					</Card.Title>
					<p className='text-body-secondary small mb-2'>
						Dati aggiornati alle {formatTime(dt, timezone)} (ora locale)
					</p>
					<LocalClock timezone={timezone} sunrise={sys.sunrise} sunset={sys.sunset} />
					<WeatherIcon code={condition.icon} size={96} label={condition.description} />
					<p className='display-3 fw-bold mb-0'>{formatTemp(main.temp)}</p>
					<p className='fs-5 first-upper mb-1'>{condition.description}</p>
					<p className='text-body-secondary'>
						Min {formatTemp(main.temp_min)} · Max {formatTemp(main.temp_max)}
					</p>
				</div>
				<WeatherDetails weather={weather} />
			</Card.Body>
		</Card>
	);
};

export default CurrentWeather;
