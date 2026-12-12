import { pseudoRandom } from '../modules/scene';
import Monument from './Monuments';

const WIDTH = 1200;
const GROUND = 300;

// Palazzi generici: larghezze e altezze "casuali" ma sempre uguali.
// skip = [da, a]: zona lasciata libera per il monumento.
const buildings = (seed, minH, maxH, skip) => {
	const list = [];
	let x = 0;
	let i = 0;
	while (x < WIDTH) {
		const w = 30 + pseudoRandom(i, seed) * 50;
		const h = minH + pseudoRandom(i, seed + 1) * (maxH - minH);
		if (!skip || x + w < skip[0] || x > skip[1]) list.push({ id: i, x, w, h });
		x += w + 2;
		i++;
	}
	return list;
};

// Finestre di un palazzo: di notte alcune sono accese
const windows = (b) => {
	const list = [];
	for (let row = 0; row * 14 + 12 < b.h - 6; row++) {
		for (let col = 0; col * 10 + 10 < b.w - 4; col++) {
			if (pseudoRandom(b.id * 100 + row * 10 + col, 11) > 0.62) {
				list.push({ key: `${row}-${col}`, x: b.x + 6 + col * 10, y: GROUND - b.h + 8 + row * 14 });
			}
		}
	}
	return list;
};

// Panorama della landing page: tutti i monumenti in fila, rimpiccioliti.
// offset = quanto il disegno è spostato rispetto a x = 0 (Big Ben ha il Parlamento a destra,
// Pisa il Duomo a sinistra): serve a centrarli nel loro spazio.
const PANORAMA = [
	{ id: 'tour-eiffel', offset: 0 },
	{ id: 'big-ben', offset: 88 },
	{ id: 'colosseo', offset: 0 },
	{ id: 'torre-pisa', offset: -93 },
	{ id: 'duomo-milano', offset: 0 },
	{ id: 'statua-liberta', offset: 0 },
	{ id: 'tokyo-tower', offset: 0 },
	{ id: 'opera-sydney', offset: 0 },
];
const PANORAMA_SCALE = 0.5;

// Skyline in fondo alla scena: palazzi sullo sfondo, il monumento della città
// (se c'è) e palazzi bassi in primo piano.
// Props: landmarkId (o null), isDay (di notte si accendono le finestre),
// panorama (true nella landing: tutti i monumenti in fila, senza palazzi in primo piano).
const Skyline = ({ landmarkId, isDay, panorama = false }) => {
	// Con il monumento lasciamo libere le due posizioni in cui può stare
	// (centro su mobile, destra su desktop: vedi .monument-position in scene.css)
	const free = landmarkId ? [400, 1130] : null;
	const back = buildings(21, 70, panorama ? 120 : landmarkId ? 150 : 210);
	const front = panorama ? [] : buildings(31, 40, 120, free);
	const slot = WIDTH / PANORAMA.length;

	return (
		// slice + xMidYMax: su mobile lo skyline viene tagliato ai lati ma il centro (il monumento) resta visibile
		<svg
			className={`skyline ${isDay ? 'skyline-day' : 'skyline-night'}`}
			viewBox={`0 0 ${WIDTH} ${GROUND}`}
			preserveAspectRatio='xMidYMax slice'
			fill='currentColor'
		>
			<g className='skyline-back'>
				{back.map((b) => (
					<rect key={b.id} x={b.x} y={GROUND - b.h} width={b.w} height={b.h} />
				))}
			</g>

			{panorama &&
				PANORAMA.map(({ id, offset }, i) => (
					// Ogni monumento al centro del suo spazio, rimpicciolito verso il basso (y = 300)
					<g
						key={id}
						transform={`translate(${slot * i + slot / 2 - offset * PANORAMA_SCALE} ${GROUND * (1 - PANORAMA_SCALE)}) scale(${PANORAMA_SCALE})`}
					>
						<Monument id={id} />
					</g>
				))}

			{landmarkId && (
				<g className='monument-position'>
					<Monument id={landmarkId} />
				</g>
			)}

			<g>
				{front.map((b) => (
					<rect key={b.id} x={b.x} y={GROUND - b.h} width={b.w} height={b.h} />
				))}
			</g>

			{!isDay && (
				<g className='skyline-windows'>
					{front.flatMap((b) => windows(b)).map((w) => (
						<rect key={`${w.key}-${w.x}`} x={w.x} y={w.y} width='5' height='7' />
					))}
				</g>
			)}
		</svg>
	);
};

export default Skyline;
