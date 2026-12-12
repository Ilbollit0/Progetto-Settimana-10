// Sagome stilizzate dei monumenti, disegnate in SVG.
// Ogni monumento è disegnato attorno a x = 0, con la base sul "terreno" y = 300,
// e viene colorato con currentColor (il colore lo decide .skyline in scene.css).

// ---------- Piccole funzioni per costruire i percorsi SVG ----------
const rect = (x, y, w, h) => `M${x},${y} h${w} v${h} h${-w} Z`;

// Arco a tutto sesto: rettangolo con la parte alta semicircolare
const arch = (x, yBottom, w, h) => {
	const r = w / 2;
	return `M${x},${yBottom} V${yBottom - h + r} A${r},${r} 0 0 1 ${x + w},${yBottom - h + r} V${yBottom} Z`;
};

const circle = (cx, cy, r) => `M${cx - r},${cy} a${r},${r} 0 1,0 ${r * 2},0 a${r},${r} 0 1,0 ${-r * 2},0`;

const polygon = (points) => `M${points.map(([x, y]) => `${x},${y}`).join(' L')} Z`;

// Ripete una forma lungo x (da from a to, ogni step) e restituisce un array di percorsi
const repeat = (from, to, step, shape) => {
	const parts = [];
	for (let x = from; x <= to; x += step) parts.push(shape(x));
	return parts;
};

// Disegna le forme (ognuna in un <path> separato, così le sovrapposizioni restano piene)
// e "buca" i fori con una maschera SVG: dove la maschera è nera la sagoma è trasparente.
const Silhouette = ({ id, shapes, holes = [] }) => (
	<>
		{holes.length > 0 && (
			<defs>
				<mask id={id} maskUnits='userSpaceOnUse' x='-400' y='-50' width='800' height='400'>
					<rect x='-400' y='-50' width='800' height='400' fill='white' />
					{holes.map((d, i) => (
						<path key={i} d={d} fill='black' />
					))}
				</mask>
			</defs>
		)}
		<g mask={holes.length > 0 ? `url(#${id})` : undefined}>
			{shapes.map((d, i) => (
				<path key={i} d={d} />
			))}
		</g>
	</>
);

// ---------- Roma: Colosseo ----------
const Colosseo = () => (
	<Silhouette
		id='mask-colosseo'
		shapes={[
			polygon([
				[-160, 300], [-160, 182], [-120, 174], [0, 162], [90, 170], [90, 180],
				[120, 190], [120, 205], [160, 212], [160, 300],
			]),
		]}
		holes={[
			...repeat(-152, 140, 22, (x) => arch(x, 296, 13, 30)), // primo ordine di archi
			...repeat(-152, 140, 22, (x) => arch(x, 258, 13, 28)), // secondo ordine
			...repeat(-152, 80, 22, (x) => arch(x, 222, 13, 22)), // terzo ordine
			...repeat(-150, 80, 22, (x) => rect(x, 186, 6, 8)), // finestrelle dell'attico
		]}
	/>
);

// ---------- Milano: Duomo ----------
const DuomoMilano = () => {
	const spireX = [-150, -125, -100, -75, -50, -25, 25, 50, 75, 100, 125, 150];
	return (
		<Silhouette
			id='mask-duomo'
			shapes={[
				rect(-150, 210, 300, 90),
				polygon([[-100, 211], [0, 158], [100, 211]]), // frontone
				...spireX.map((x, i) => polygon([[x - 5, 212], [x, 150 - (i % 3) * 12], [x + 5, 212]])),
				rect(-6, 75, 12, 90), // guglia centrale
				polygon([[-6, 76], [0, 34], [6, 76]]),
				circle(0, 28, 5), // la Madonnina
			]}
			holes={repeat(-110, 90, 50, (x) => arch(x, 300, 20, 42))} // portali
		/>
	);
};

// ---------- Pisa: Torre pendente e Duomo ----------
const TorrePisa = () => {
	const loggias = [];
	for (let y = 120; y <= 285; y += 28) loggias.push(...repeat(-18, 12, 10, (x) => arch(x, y, 6, 15)));
	return (
		<>
			{/* Il Duomo di Pisa, a sinistra della torre */}
			<Silhouette
				id='mask-duomo-pisa'
				shapes={[
					rect(-210, 240, 150, 60),
					polygon([[-210, 241], [-170, 218], [-130, 241]]),
					'M-140,241 A32,28 0 0 1 -76,241 Z', // cupola
				]}
			/>
			{/* La torre è inclinata di 5 gradi attorno alla sua base */}
			<g transform='rotate(5 0 300)'>
				<Silhouette
					id='mask-torre-pisa'
					shapes={[
						rect(-24, 90, 48, 210),
						rect(-18, 66, 36, 25), // cella campanaria
						polygon([[-18, 67], [0, 56], [18, 67]]),
					]}
					holes={loggias}
				/>
			</g>
		</>
	);
};

// ---------- Parigi: Tour Eiffel ----------
const TourEiffel = () => (
	<Silhouette
		id='mask-eiffel'
		shapes={[
			// Contorno della torre; l'ultima curva (Q) disegna l'arco tra le gambe
			'M-80,300 L-50,230 L-58,230 L-58,220 L-40,220 L-22,150 L-30,150 L-30,142 L-18,142 ' +
				'L-6,60 L-3,30 L0,12 L3,30 L6,60 L18,142 L30,142 L30,150 L22,150 L40,220 L58,220 ' +
				'L58,230 L50,230 L80,300 L55,300 Q0,236 -55,300 Z',
		]}
	/>
);

// ---------- Londra: Big Ben e Parlamento ----------
const BigBen = () => (
	<Silhouette
		id='mask-big-ben'
		shapes={[
			rect(-20, 120, 40, 180), // torre
			rect(-26, 75, 52, 50), // blocco dell'orologio
			rect(-20, 50, 40, 26), // cella campanaria
			polygon([[-22, 51], [0, 10], [22, 51]]), // tetto a punta
			rect(-1.5, 0, 3, 12),
			rect(20, 240, 160, 60), // Parlamento
			...repeat(30, 170, 20, (x) => polygon([[x - 4, 241], [x, 224], [x + 4, 241]])),
			rect(168, 196, 34, 104), // Victoria Tower
		]}
		holes={[
			circle(0, 100, 16), // quadrante dell'orologio
			...repeat(-14, 6, 10, (x) => arch(x, 72, 6, 14)),
			rect(-12, 140, 4, 150),
			rect(8, 140, 4, 150),
			...repeat(32, 150, 20, (x) => arch(x, 290, 8, 22)), // finestre del Parlamento
		]}
	/>
);

// Lancette dell'orologio, disegnate sopra il quadrante bucato
const BigBenHands = () => <path d={`${rect(-1, 88, 2, 13)} ${rect(-1, 99, 11, 2)}`} />;

// ---------- New York: Statua della Libertà ----------
const StatuaLiberta = () => (
	<Silhouette
		id='mask-liberta'
		shapes={[
			polygon([[-42, 300], [-42, 252], [-30, 252], [-30, 200], [30, 200], [30, 252], [42, 252], [42, 300]]), // piedistallo
			polygon([[-15, 201], [-12, 132], [-17, 122], [-10, 97], [10, 97], [13, 120], [15, 201]]), // corpo e veste
			circle(0, 88, 9), // testa
			polygon([[-9, 82], [-16, 72], [-5, 79], [0, 68], [5, 79], [16, 72], [9, 82]]), // corona
			polygon([[6, 108], [13, 58], [20, 58], [14, 112]]), // braccio alzato
			polygon([[13, 58], [21, 58], [19, 50], [15, 50]]), // torcia
			'M17,50 Q11,40 17,30 Q23,40 17,50 Z', // fiamma
			polygon([[-16, 124], [-27, 118], [-25, 144], [-15, 146]]), // tavola della legge
		]}
	/>
);

// ---------- Sydney: Opera House ----------
// Ogni "guscio": punta in alto a sinistra, lato destro curvo che scende fino alla base
const sail = (x, w, h) => `M${x},272 L${x + w * 0.12},${272 - h} Q${x + w * 0.95},${272 - h * 0.75} ${x + w},272 Z`;

const OperaSydney = () => (
	<Silhouette
		id='mask-opera'
		shapes={[
			rect(-170, 270, 340, 30), // basamento
			...[[-150, 62, 62], [-120, 78, 92], [-78, 92, 122], [10, 60, 66], [38, 76, 96], [80, 84, 112]].map(
				([x, w, h]) => sail(x, w, h), // le "vele"
			),
		]}
	/>
);

// ---------- Tokyo: Tokyo Tower ----------
// Più snella della Tour Eiffel, con due piattaforme squadrate, antenna lunga
// e le tipiche fasce orizzontali (fatte con sottili tagli nella maschera)
const TokyoTower = () => {
	// Mezza larghezza della torre all'altezza y (parte bassa e parte alta)
	const halfLow = (y) => 30 + ((y - 182) / 118) * 40;
	const halfHigh = (y) => 8 + ((y - 92) / 74) * 9;
	const band = (y, half) => rect(-half + 5, y, (half - 5) * 2, 3);
	return (
		<Silhouette
			id='mask-tokyo'
			shapes={[
				'M-70,300 L-30,182 L-42,182 L-42,164 L-17,164 L-8,94 L-17,94 L-17,78 L-5,78 L-2,40 ' +
					'L-1,-5 L1,-5 L2,40 L5,78 L17,78 L17,94 L8,94 L17,164 L42,164 L42,182 L30,182 L70,300 ' +
					'L46,300 Q0,238 -46,300 Z',
			]}
			holes={[
				band(205, halfLow(205)),
				band(228, halfLow(228)),
				band(120, halfHigh(120)),
				band(142, halfHigh(142)),
				...repeat(-36, 30, 11, (x) => rect(x, 169, 6, 9)), // finestre della piattaforma grande
				...repeat(-12, 8, 9, (x) => rect(x, 82, 4, 8)), // finestre della piattaforma alta
			]}
		/>
	);
};

const BigBenWithHands = () => (
	<>
		<BigBen />
		<BigBenHands />
	</>
);

const MONUMENTS = {
	colosseo: Colosseo,
	'duomo-milano': DuomoMilano,
	'torre-pisa': TorrePisa,
	'tour-eiffel': TourEiffel,
	'big-ben': BigBenWithHands,
	'statua-liberta': StatuaLiberta,
	'opera-sydney': OperaSydney,
	'tokyo-tower': TokyoTower,
};

// Unico componente esportato: disegna il monumento con l'id indicato (o niente)
const Monument = ({ id }) => {
	const Drawing = MONUMENTS[id];
	return Drawing ? <Drawing /> : null;
};

export default Monument;
