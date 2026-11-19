// Etiqueta mono numerada de cada sección: «03 —— THINGS I'VE BUILT».
const pad = (n) => String(n).padStart(2, "0");

const SectionLabel = ({ index, label, className = "" }) => (
  <p className={`eyebrow ${className}`.trim()}>
    <span className="num">{pad(index)}</span>
    <span className="rule" aria-hidden="true" />
    <span>{label}</span>
  </p>
);

export default SectionLabel;
