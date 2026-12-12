import { Row, Col } from 'react-bootstrap';
import {
	WiThermometer, WiHumidity, WiStrongWind, WiBarometer, WiSunrise, WiSunset, WiFog, WiCloud,
} from 'react-icons/wi';
import { formatTemp, formatTime, formatWindDirection, formatVisibility } from '../modules/format';

// Griglia di dettagli con icona (percepita, umidità, vento...).
// Usata sia da CurrentWeather (pagina di dettaglio) sia da FavoriteCard (card dei preferiti).
// compact: icone e testi più piccoli e sempre 2 colonne, per le card strette.
const WeatherDetails = ({ weather, compact = false }) => {
	const { sys, main, wind, timezone, visibility, clouds } = weather;

	const details = [
		{ icon: WiThermometer, label: 'Percepita', value: formatTemp(main.feels_like) },
		{ icon: WiHumidity, label: 'Umidità', value: `${main.humidity}%` },
		// L'API restituisce il vento in m/s: × 3.6 per i km/h
		{
			icon: WiStrongWind,
			label: 'Vento',
			value: `${Math.round(wind.speed * 3.6)} km/h ${formatWindDirection(wind.deg)}`,
		},
		{ icon: WiBarometer, label: 'Pressione', value: `${main.pressure} hPa` },
		{ icon: WiSunrise, label: 'Alba', value: formatTime(sys.sunrise, timezone) },
		{ icon: WiSunset, label: 'Tramonto', value: formatTime(sys.sunset, timezone) },
		{ icon: WiFog, label: 'Visibilità', value: formatVisibility(visibility) },
		{ icon: WiCloud, label: 'Nuvolosità', value: `${clouds.all}%` },
	];

	return (
		// Mobile first: 2 colonne su smartphone; nella pagina di dettaglio 4 da md in su
		<Row className='g-2'>
			{details.map(({ icon: Icon, label, value }) => (
				<Col xs={6} md={compact ? 6 : 3} key={label}>
					<div className={`border rounded h-100 d-flex align-items-center gap-2 ${compact ? 'p-1' : 'p-2'}`}>
						<Icon size={compact ? 24 : 32} className='text-primary flex-shrink-0' aria-hidden='true' />
						<div className={compact ? 'small lh-sm' : ''}>
							<div className='small text-body-secondary'>{label}</div>
							<div className='fw-semibold'>{value}</div>
						</div>
					</div>
				</Col>
			))}
		</Row>
	);
};

export default WeatherDetails;
