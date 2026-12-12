import { useState, useEffect } from 'react';
import { Badge } from 'react-bootstrap';
import { WiDaySunny, WiMoonAltWaxingCrescent3 } from 'react-icons/wi';
import { FaRegClock, FaGlobeEurope } from 'react-icons/fa';
import { formatTime, formatUtcOffset, formatTimeDifference } from '../modules/format';

// Orologio con l'ora locale della città, aggiornato ogni 30 secondi.
// Mostra anche se è giorno o notte, il fuso orario e la differenza con l'ora dell'utente.
// Props dall'API Current Weather: timezone, sunrise, sunset (secondi).
const LocalClock = ({ timezone, sunrise, sunset }) => {
	const [now, setNow] = useState(() => Math.floor(Date.now() / 1000));

	useEffect(() => {
		const timer = setInterval(() => setNow(Math.floor(Date.now() / 1000)), 30000);
		// Pulizia: fermiamo il timer quando il componente viene smontato
		return () => clearInterval(timer);
	}, []);

	const isDay = now >= sunrise && now < sunset;

	return (
		<div className='d-flex flex-wrap justify-content-center gap-2 mb-2'>
			<Badge bg='dark' className='d-flex align-items-center gap-1 fs-6 fw-normal'>
				<FaRegClock aria-hidden='true' />
				<span>
					Ora locale <strong>{formatTime(now, timezone)}</strong>
				</span>
			</Badge>
			<Badge
				bg={isDay ? 'warning' : 'primary'}
				text='dark'
				className='d-flex align-items-center gap-1 fs-6 fw-normal'
			>
				{isDay ? <WiDaySunny size={20} aria-hidden='true' /> : <WiMoonAltWaxingCrescent3 size={20} aria-hidden='true' />}
				{isDay ? 'Giorno' : 'Notte'}
			</Badge>
			<Badge bg='dark' className='d-flex align-items-center gap-1 fs-6 fw-normal'>
				<FaGlobeEurope aria-hidden='true' />
				{formatUtcOffset(timezone)} · {formatTimeDifference(timezone)}
			</Badge>
		</div>
	);
};

export default LocalClock;
