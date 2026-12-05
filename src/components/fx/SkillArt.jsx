// Dibujos de línea para las tarjetas del coverflow de skills, uno por
// categoría (mismo `id` que skillsBase). Trazo fino + nodos rellenos.
// Las clases `sa-*` animan cada dibujo en bucle, solo en la tarjeta del centro
// y sin reduced-motion (ver «Skills · dibujos animados» en index.css).
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
const Node = ({ cx, cy, r = 7, className, style }) => (
  <g className={className} style={style}>
    <circle cx={cx} cy={cy} r={r} fill="var(--cf-node)" stroke="currentColor" strokeWidth="1.4" />
    <circle cx={cx} cy={cy} r={r * 0.3} fill="currentColor" />
  </g>
);

// Retardo escalonado para las animaciones en cadena.
const d = (s) => ({ animationDelay: `${s}s` });

const LOOP =
  "M80 50c-10-14-22-22-34-22-12 0-22 10-22 22s10 22 22 22c12 0 24-8 34-22s22-22 34-22c12 0 22 10 22 22s-10 22-22 22c-12 0-24-8-34-22z";

const ART = {
  languages: (
    <>
      <rect x="22" y="14" width="116" height="72" rx="8" {...S} />
      <path d="M22 28h116" {...S} />
      <circle cx="31" cy="21" r="1.8" fill="currentColor" />
      <circle cx="38" cy="21" r="1.8" fill="currentColor" />
      <path className="sa-bracket-l" d="M62 44l-12 12 12 12" {...S} strokeWidth="2.2" />
      <path className="sa-bracket-r" d="M98 44l12 12-12 12" {...S} strokeWidth="2.2" />
      <path className="sa-slash" d="M86 40l-12 32" {...S} strokeWidth="2.2" pathLength="1" />
    </>
  ),
  backend: (
    <>
      <path className="sa-flow" d="M80 26L44 64M80 26v38M80 26l36 38" {...S} />
      <path d="M44 64l-3 4M80 64v4M116 64l3 4" {...S} />
      <Node cx={80} cy={24} r={10} className="sa-pulse" />
      <Node cx={42} cy={70} className="sa-pulse" style={d(0.45)} />
      <Node cx={80} cy={72} className="sa-pulse" style={d(0.55)} />
      <Node cx={118} cy={70} className="sa-pulse" style={d(0.65)} />
    </>
  ),
  data: (
    <>
      <ellipse cx="54" cy="28" rx="24" ry="8" {...S} />
      <path d="M30 28v40c0 4.4 10.7 8 24 8s24-3.6 24-8V28M30 48c0 4.4 10.7 8 24 8s24-3.6 24-8" {...S} />
      <path className="sa-dash" d="M92 36h40M92 50h40M92 64h40" {...S} strokeDasharray="4 6" />
      <path d="M84 50h4" {...S} />
      <rect className="sa-packet" x="96" y="31" width="10" height="10" rx="2" fill="currentColor" opacity="0.8" />
      <rect className="sa-packet" style={d(0.5)} x="112" y="45" width="10" height="10" rx="2" fill="currentColor" opacity="0.5" />
      <rect className="sa-packet" style={d(1)} x="100" y="59" width="10" height="10" rx="2" fill="currentColor" opacity="0.3" />
    </>
  ),
  ai: (
    <>
      {[30, 50, 70].map((a) =>
        [22, 50, 78].map((b) => (
          <path key={`${a}-${b}`} className="sa-edge" d={`M44 ${a}L80 ${b}`} {...S} strokeWidth="1" opacity="0.6" />
        ))
      )}
      {[22, 50, 78].map((a) =>
        [36, 64].map((b) => (
          <path key={`o${a}-${b}`} className="sa-edge" style={d(0.5)} d={`M80 ${a}L116 ${b}`} {...S} strokeWidth="1" opacity="0.6" />
        ))
      )}
      {[30, 50, 70].map((y, i) => (
        <Node key={`i${y}`} cx={44} cy={y} r={6} className="sa-pulse" style={d(i * 0.08)} />
      ))}
      {[22, 50, 78].map((y, i) => (
        <Node key={`h${y}`} cx={80} cy={y} r={6} className="sa-pulse" style={d(0.45 + i * 0.08)} />
      ))}
      {[36, 64].map((y, i) => (
        <Node key={`o${y}`} cx={116} cy={y} r={6} className="sa-pulse" style={d(0.9 + i * 0.08)} />
      ))}
    </>
  ),
  devops: (
    <>
      <path d={LOOP} {...S} opacity="0.3" />
      <path className="sa-loop" d={LOOP} {...S} strokeWidth="2.2" pathLength="100" />
      {/* Flechas tangentes al trazo y en el sentido en que corre el segmento animado:
          arriba a la derecha hacia la derecha y abajo a la izquierda también hacia la
          derecha (el bucle izquierdo gira al revés que el derecho). */}
      <path d="M110 22l6 6-6 6M44 66l6 6-6 6" {...S} strokeWidth="2" />
    </>
  ),
};

const SkillArt = ({ id }) => (
  <svg viewBox="0 0 160 100" aria-hidden="true" focusable="false" className="sa">
    {ART[id] ?? ART.backend}
  </svg>
);

export default SkillArt;
