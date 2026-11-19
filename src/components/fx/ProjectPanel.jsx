import ProjectArt from "./ProjectArt";

// Ventana de "UI ilustrativa": barra con tres puntos y nombre de archivo mono,
// cuerpo con la ilustración del proyecto y rótulo abajo a la derecha.
const ProjectPanel = ({ id, file, label }) => (
  <div className="pa-panel" aria-hidden="true">
    <div className="pa-bar">
      <span className="pa-dots">
        <i />
        <i />
        <i />
      </span>
      <span className="pa-file">{file}</span>
    </div>
    <div className="pa-art">
      <ProjectArt id={id} />
    </div>
    <span className="pa-tag">{label}</span>
  </div>
);

export default ProjectPanel;
