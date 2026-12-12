import { Card, Row, Col } from 'react-bootstrap';
import { WiRaindrop } from 'react-icons/wi';
import WeatherIcon from './WeatherIcon';
import { formatDay, formatTemp } from '../modules/format';

// Previsioni dei prossimi giorni. Riceve come prop i giorni già raggruppati,
// il giorno selezionato e la funzione da chiamare al clic su un giorno.
const DailyForecast = ({ days, selectedDate, onSelectDay }) => {
	return (
		<Card className='shadow-sm'>
			<Card.Body>
				<Card.Title as='h2' className='h5'>
					Prossimi giorni
				</Card.Title>
				<p className='small text-body-secondary'>
					Tocca un giorno per vederne la temperatura nel grafico.
				</p>
				{/* Mobile first: un giorno per riga; da md in su i giorni sono colonne affiancate */}
				<Row className='g-2'>
					{days.map((day) => (
						<Col xs={12} md key={day.date}>
							{/* Ogni giorno è un bottone: accessibile da tastiera, aria-pressed dice se è selezionato */}
							<button
								type='button'
								onClick={() => onSelectDay(day.date)}
								aria-pressed={selectedDate === day.date}
								className={`day-button border rounded p-2 w-100 h-100 d-flex flex-md-column align-items-center gap-2 text-start text-md-center ${
									selectedDate === day.date ? 'active' : ''
								}`}
							>
								<div className='flex-grow-1 flex-md-grow-0'>
									<div className='fw-semibold first-upper'>{formatDay(day.date)}</div>
									<div className='small text-body-secondary first-upper'>
										{day.description}
									</div>
								</div>
								<WeatherIcon code={day.icon} size={44} label={day.description} className='flex-shrink-0' />
								<div className='text-end text-md-center'>
									<div>
										<span className='fw-bold'>{formatTemp(day.max)}</span>{' '}
										<span className='text-body-secondary'>{formatTemp(day.min)}</span>
									</div>
									<div className='small text-primary'>
										<WiRaindrop size={20} aria-hidden='true' />
										<span className='visually-hidden'>Probabilità di pioggia </span>
										{Math.round(day.pop * 100)}%
									</div>
								</div>
							</button>
							{day.isPartial && (
								<div className='small text-body-secondary text-md-center'>dati parziali</div>
							)}
						</Col>
					))}
				</Row>
			</Card.Body>
		</Card>
	);
};

export default DailyForecast;
