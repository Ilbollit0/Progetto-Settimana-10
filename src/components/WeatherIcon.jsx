import {
	WiDaySunny, WiNightClear, WiDayCloudy, WiNightAltCloudy, WiCloud, WiCloudy,
	WiShowers, WiDayRain, WiNightAltRain, WiThunderstorm, WiSnow, WiFog, WiNa,
} from 'react-icons/wi';

// Collega il codice icona di OpenWeatherMap (es. "01d", "10n") a un'icona di react-icons.
// d = giorno, n = notte. Documentazione: https://openweathermap.org/weather-conditions
const ICONS = {
	'01d': WiDaySunny, '01n': WiNightClear,
	'02d': WiDayCloudy, '02n': WiNightAltCloudy,
	'03d': WiCloud, '03n': WiCloud,
	'04d': WiCloudy, '04n': WiCloudy,
	'09d': WiShowers, '09n': WiShowers,
	'10d': WiDayRain, '10n': WiNightAltRain,
	'11d': WiThunderstorm, '11n': WiThunderstorm,
	'13d': WiSnow, '13n': WiSnow,
	'50d': WiFog, '50n': WiFog,
};

const WeatherIcon = ({ code, size = 64, label, className }) => {
	const Icon = ICONS[code] ?? WiNa;
	return <Icon size={size} className={className} role='img' aria-label={label} />;
};

export default WeatherIcon;
