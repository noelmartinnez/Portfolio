// Cuatro marcas de esquina tipo visor de cámara. El padre debe tener position: relative.
const CornerMarks = ({ className = "" }) => (
  <span className={`cmarks ${className}`.trim()} aria-hidden="true">
    <i />
    <i />
    <i />
    <i />
  </span>
);

export default CornerMarks;
