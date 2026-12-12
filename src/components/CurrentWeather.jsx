import { Card, Row, Col } from 'react-bootstrap';
import {
	WiThermometer, WiHumidity, WiStrongWind, WiBarometer, WiSunrise, WiSunset,
} from 'react-icons/wi';
import WeatherIcon from './WeatherIcon';
import { formatTemp, formatTime } from '../modules/format';

// Card con il meteo attuale. Riceve come prop la risposta dell'API Current Weather.
const CurrentWeather = ({ weather }) => {
	const { name, sys, main, wind, timezone, dt } = weather;
	const condition = weather.weather[0];

	const details = [
		{ icon: WiThermometer, label: 'Percepita', value: formatTemp(main.feels_like) },
		{ icon: WiHumidity, label: 'Umidità', value: `${main.humidity}%` },
		// L'API restituisce il vento in m/s: × 3.6 per i km/h
		{ icon: WiStrongWind, label: 'Vento', value: `${Math.round(wind.speed * 3.6)} km/h` },
		{ icon: WiBarometer, label: 'Pressione', value: `${main.pressure} hPa` },
		{ icon: WiSunrise, label: 'Alba', value: formatTime(sys.sunrise, timezone) },
		{ icon: WiSunset, label: 'Tramonto', value: formatTime(sys.sunset, timezone) },
	];

	return (
		<Card className='shadow-sm'>
			<Card.Body>
				<div className='text-center'>
					<Card.Title as='h1' className='mb-0'>
						{name}, {sys.country}
					</Card.Title>
					<p className='text-body-secondary small'>
						Aggiornato alle {formatTime(dt, timezone)} (ora locale)
					</p>
					<WeatherIcon code={condition.icon} size={96} label={condition.description} />
					<p className='display-3 fw-bold mb-0'>{formatTemp(main.temp)}</p>
					<p className='fs-5 text-capitalize mb-1'>{condition.description}</p>
					<p className='text-body-secondary'>
						Min {formatTemp(main.temp_min)} · Max {formatTemp(main.temp_max)}
					</p>
				</div>

				{/* Mobile first: 2 colonne su smartphone, 3 da md in su */}
				<Row className='g-2'>
					{details.map(({ icon: Icon, label, value }) => (
						<Col xs={6} md={4} key={label}>
							<div className='border rounded p-2 h-100 d-flex align-items-center gap-2'>
								<Icon size={32} className='text-primary flex-shrink-0' aria-hidden='true' />
								<div>
									<div className='small text-body-secondary'>{label}</div>
									<div className='fw-semibold'>{value}</div>
								</div>
							</div>
						</Col>
					))}
				</Row>
			</Card.Body>
		</Card>
	);
};

export default CurrentWeather;
