import { Card, Button } from 'react-bootstrap';
import {
	ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine,
} from 'recharts';
import { WiSunrise, WiSunset } from 'react-icons/wi';
import { getSunEvents } from '../modules/forecast';
import { formatTime } from '../modules/format';

// Colori del grafico: azzurro cielo (come --app-sky in custom.css), testo chiaro
// per gli assi e giallo sole per le linee di alba e tramonto
const LINE_COLOR = '#38bdf8';
const AXIS_COLOR = 'rgba(255, 255, 255, 0.75)';
const SUN_COLOR = '#fbbf24';

// Tooltip personalizzato: ora, temperatura e descrizione
const ChartTooltip = ({ active, payload }) => {
	if (!active || !payload?.length) return null;
	const { time, temp, description } = payload[0].payload;
	return (
		<div className='bg-body border rounded shadow-sm px-2 py-1 small'>
			<div className='fw-semibold'>ore {time}</div>
			<div>
				{temp}° <span className='text-body-secondary first-upper'>{description}</span>
			</div>
		</div>
	);
};

// Grafico della temperatura (prossime 24 ore o giorno selezionato).
// Props: data (punti da getHourlyTemps/getDayTemps), title, onReset (opzionale),
// sun = { sunrise, sunset, timezone } dall'API Current Weather per alba e tramonto.
const TemperatureChart = ({ data, title, onReset, sun }) => {
	const sunEvents = sun
		? getSunEvents(sun.sunrise, sun.sunset, data[0].ts, data[data.length - 1].ts)
		: [];

	return (
		<Card className='shadow-sm'>
			<Card.Body>
				<div className='d-flex justify-content-between align-items-center gap-2 mb-2'>
					<Card.Title as='h2' className='h5 mb-0'>
						{title}
					</Card.Title>
					{/* Il bottone compare solo quando è selezionato un giorno */}
					{onReset && (
						<Button variant='outline-secondary' size='sm' onClick={onReset}>
							Prossime 24 ore
						</Button>
					)}
				</div>

				{/* ResponsiveContainer adatta la larghezza al contenitore: mobile first */}
				<div aria-hidden='true'>
					<ResponsiveContainer width='100%' height={220}>
						<AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
							<defs>
								<linearGradient id='tempFill' x1='0' y1='0' x2='0' y2='1'>
									<stop offset='0%' stopColor={LINE_COLOR} stopOpacity={0.3} />
									<stop offset='100%' stopColor={LINE_COLOR} stopOpacity={0} />
								</linearGradient>
							</defs>
							<CartesianGrid vertical={false} stroke='rgba(255, 255, 255, 0.15)' />
							{/* Asse del tempo numerico (non a etichette): così alba e tramonto
							    si possono disegnare nel punto esatto, anche tra due previsioni */}
							<XAxis
								dataKey='ts'
								type='number'
								domain={['dataMin', 'dataMax']}
								ticks={data.map((point) => point.ts)}
								tickFormatter={(ts) => data.find((point) => point.ts === ts)?.time ?? ''}
								tickLine={false}
								axisLine={false}
								fontSize={12}
								interval='preserveStartEnd'
								tick={{ fill: AXIS_COLOR }}
							/>
							<YAxis tickLine={false} axisLine={false} fontSize={12} unit='°' domain={['dataMin - 2', 'dataMax + 2']} allowDecimals={false} tick={{ fill: AXIS_COLOR }} />
							<Tooltip content={<ChartTooltip />} cursor={{ strokeDasharray: '4 4' }} />
							{sunEvents.map((event) => (
								<ReferenceLine
									key={event.ts}
									x={event.ts}
									stroke={SUN_COLOR}
									strokeDasharray='4 4'
									strokeOpacity={0.8}
								/>
							))}
							<Area
								type='monotone'
								// Animazione disattivata: con l'asse del tempo numerico, nei test
								// l'animazione d'ingresso lasciava visibili solo i punti senza la linea
								isAnimationActive={false}
								dataKey='temp'
								stroke={LINE_COLOR}
								strokeWidth={2}
								fill='url(#tempFill)'
								dot={{ r: 4, fill: LINE_COLOR, strokeWidth: 0 }}
								activeDot={{ r: 6 }}
							/>
						</AreaChart>
					</ResponsiveContainer>
				</div>

				{/* Legenda delle linee gialle: scritta sotto il grafico, così su mobile non si sovrappone */}
				{sunEvents.length > 0 && (
					<div className='d-flex flex-wrap justify-content-center gap-3 small mt-1'>
						{sunEvents.map((event) => {
							const Icon = event.type === 'sunrise' ? WiSunrise : WiSunset;
							return (
								<span key={event.ts} className='d-flex align-items-center gap-1'>
									<Icon size={22} style={{ color: SUN_COLOR }} aria-hidden='true' />
									{event.type === 'sunrise' ? 'Alba' : 'Tramonto'} {formatTime(event.ts, sun.timezone)}
								</span>
							);
						})}
						<span className='text-body-secondary'>(linee tratteggiate gialle)</span>
					</div>
				)}

				{/* Accessibilità: gli stessi dati in tabella per chi usa uno screen reader */}
				<table className='visually-hidden'>
					<caption>{title}</caption>
					<thead>
						<tr>
							<th scope='col'>Ora</th>
							<th scope='col'>Temperatura</th>
						</tr>
					</thead>
					<tbody>
						{data.map((point) => (
							<tr key={point.ts}>
								<td>{point.time}</td>
								<td>{point.temp}°, {point.description}</td>
							</tr>
						))}
					</tbody>
				</table>
			</Card.Body>
		</Card>
	);
};

export default TemperatureChart;
