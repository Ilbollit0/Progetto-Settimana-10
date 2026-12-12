import { Card, Row, Col, Badge } from 'react-bootstrap';
import { MdAir } from 'react-icons/md';

// Livelli dell'indice di qualità dell'aria di OpenWeatherMap (1 = migliore, 5 = peggiore).
// Il colore accompagna sempre il testo: il livello non è indicato solo dal colore.
const LEVELS = {
	1: { label: 'Buona', bg: 'success' },
	2: { label: 'Discreta', bg: 'info' },
	3: { label: 'Moderata', bg: 'warning' },
	4: { label: 'Scarsa', bg: 'danger' },
	5: { label: 'Pessima', bg: 'dark' },
};

// Inquinanti principali mostrati (concentrazioni in μg/m³)
const POLLUTANTS = [
	{ key: 'pm2_5', label: 'PM2.5' },
	{ key: 'pm10', label: 'PM10' },
	{ key: 'o3', label: 'Ozono (O₃)' },
	{ key: 'no2', label: 'Biossido di azoto (NO₂)' },
];

// Riceve come prop la risposta dell'API Air Pollution
const AirQuality = ({ air }) => {
	const { main, components } = air.list[0];
	const level = LEVELS[main.aqi];

	return (
		<Card className='shadow-sm'>
			<Card.Body>
				<div className='d-flex align-items-center justify-content-between gap-2 mb-3'>
					<Card.Title as='h2' className='h5 mb-0 d-flex align-items-center gap-2'>
						<MdAir className='text-primary' aria-hidden='true' />
						Qualità dell'aria
					</Card.Title>
					{level && (
						<Badge bg={level.bg} text={level.bg === 'warning' || level.bg === 'info' ? 'dark' : undefined} className='fs-6'>
							{level.label} ({main.aqi}/5)
						</Badge>
					)}
				</div>
				{/* Mobile first: 2 colonne su smartphone, 4 da md in su */}
				<Row className='g-2'>
					{POLLUTANTS.map(({ key, label }) => (
						<Col xs={6} md={3} key={key}>
							<div className='border rounded p-2 h-100'>
								<div className='small text-body-secondary'>{label}</div>
								<div className='fw-semibold'>
									{components[key].toLocaleString('it-IT', { maximumFractionDigits: 1 })}{' '}
									<span className='small fw-normal'>μg/m³</span>
								</div>
							</div>
						</Col>
					))}
				</Row>
			</Card.Body>
		</Card>
	);
};

export default AirQuality;
