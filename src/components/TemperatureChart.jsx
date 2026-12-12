import { Card } from 'react-bootstrap';
import {
	ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts';

// Colore della serie: per ora il primary di Bootstrap, verrà sistemato con la grafica
const LINE_COLOR = '#0d6efd';

// Tooltip personalizzato: ora, temperatura e descrizione
const ChartTooltip = ({ active, payload }) => {
	if (!active || !payload?.length) return null;
	const { time, temp, description } = payload[0].payload;
	return (
		<div className='bg-body border rounded shadow-sm px-2 py-1 small'>
			<div className='fw-semibold'>ore {time}</div>
			<div>
				{temp}° <span className='text-body-secondary text-capitalize'>{description}</span>
			</div>
		</div>
	);
};

// Grafico della temperatura delle prossime 24 ore.
// Riceve come prop i dati già preparati da getHourlyTemps().
const TemperatureChart = ({ data }) => {
	return (
		<Card className='shadow-sm'>
			<Card.Body>
				<Card.Title as='h2' className='h5'>
					Temperatura nelle prossime 24 ore
				</Card.Title>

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
							<CartesianGrid vertical={false} strokeOpacity={0.3} />
							<XAxis dataKey='time' tickLine={false} axisLine={false} fontSize={12} interval='preserveStartEnd' />
							<YAxis tickLine={false} axisLine={false} fontSize={12} unit='°' domain={['dataMin - 2', 'dataMax + 2']} allowDecimals={false} />
							<Tooltip content={<ChartTooltip />} cursor={{ strokeDasharray: '4 4' }} />
							<Area
								type='monotone'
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

				{/* Accessibilità: gli stessi dati in tabella per chi usa uno screen reader */}
				<table className='visually-hidden'>
					<caption>Temperatura nelle prossime 24 ore</caption>
					<thead>
						<tr>
							<th scope='col'>Ora</th>
							<th scope='col'>Temperatura</th>
						</tr>
					</thead>
					<tbody>
						{data.map((point) => (
							<tr key={point.time}>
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
