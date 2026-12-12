import { useEffect } from 'react';
import { getScene, pseudoRandom } from '../modules/scene';
import '../styles/scene.css';

// Crea n elementi con posizione, ritardo e durata "casuali" ma stabili
const particles = (count, seed) =>
	Array.from({ length: count }, (_, i) => ({
		id: i,
		left: `${(pseudoRandom(i, seed) * 100).toFixed(2)}%`,
		delay: `${(-pseudoRandom(i, seed + 1) * 10).toFixed(2)}s`,
		duration: (0.6 + pseudoRandom(i, seed + 2) * 0.6).toFixed(2),
		size: (0.5 + pseudoRandom(i, seed + 3)).toFixed(2),
	}));

const RAIN = particles(80, 1);
const SNOW = particles(60, 2);
const STARS = particles(50, 3);
const CLOUDS = particles(6, 4);

// Sfondo animato della pagina di dettaglio: cielo, sole/luna, nuvole, pioggia, neve...
// Props: iconCode (es. "10n") e temp, dall'API Current Weather; children = livelli extra (skyline).
const WeatherScene = ({ iconCode, temp, children }) => {
	const scene = getScene(iconCode, temp);
	const { type, isDay } = scene;

	// Sui cieli chiari aggiungiamo un attributo al <body>: in scene.css scurisce il vetro.
	// La funzione di pulizia lo toglie quando si esce dalla pagina.
	useEffect(() => {
		document.body.dataset.sceneLight = scene.isLight;
		return () => delete document.body.dataset.sceneLight;
	}, [scene.isLight]);

	const showSun = isDay && (type === 'clear' || type === 'few-clouds');
	const showMoon = !isDay && (type === 'clear' || type === 'few-clouds');
	const showStars = !isDay && (type === 'clear' || type === 'few-clouds');
	const cloudCount = { 'few-clouds': 2, clouds: 6, rain: 6, storm: 6, snow: 4, fog: 3 }[type] ?? 0;
	const showRain = type === 'rain' || type === 'storm';

	return (
		// aria-hidden: è solo decorazione, le informazioni sono già scritte nelle card
		<div className={`weather-scene scene-${scene.name}`} aria-hidden='true'>
			{showStars && STARS.map((star) => (
				<span
					key={star.id}
					className='star'
					style={{
						left: star.left,
						top: `${(pseudoRandom(star.id, 9) * 60).toFixed(2)}%`,
						animationDelay: star.delay,
						transform: `scale(${star.size})`,
					}}
				/>
			))}

			{showSun && <div className='sun' />}
			{showMoon && <div className='moon' />}

			{CLOUDS.slice(0, cloudCount).map((cloud) => (
				<div
					key={cloud.id}
					className={`cloud ${type === 'rain' || type === 'storm' ? 'cloud-dark' : ''}`}
					style={{
						top: `${(5 + pseudoRandom(cloud.id, 7) * 30).toFixed(2)}%`,
						animationDuration: `${(60 + pseudoRandom(cloud.id, 8) * 60).toFixed(0)}s`,
						animationDelay: `${(-pseudoRandom(cloud.id, 6) * 120).toFixed(0)}s`,
						transform: `scale(${cloud.size})`,
						// Posizione fissa usata solo con "riduci movimento" (vedi scene.css)
						'--cloud-x': `${(pseudoRandom(cloud.id, 5) * 85).toFixed(2)}vw`,
					}}
				/>
			))}

			{showRain && RAIN.map((drop) => (
				<span
					key={drop.id}
					className='drop'
					style={{ left: drop.left, animationDelay: drop.delay, animationDuration: `${drop.duration}s` }}
				/>
			))}

			{type === 'snow' && SNOW.map((flake) => (
				<span
					key={flake.id}
					className='flake'
					style={{
						left: flake.left,
						animationDelay: flake.delay,
						animationDuration: `${(flake.duration * 10).toFixed(1)}s`,
						transform: `scale(${flake.size})`,
					}}
				/>
			))}

			{type === 'storm' && <div className='lightning' />}
			{type === 'fog' && (
				<>
					<div className='fog fog-1' />
					<div className='fog fog-2' />
				</>
			)}

			{scene.tint && <div className={`tint tint-${scene.tint}`} />}

			{/* Livelli extra passati dal genitore (lo skyline della città) */}
			{children}
		</div>
	);
};

export default WeatherScene;
