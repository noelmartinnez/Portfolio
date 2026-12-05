import ProjectArt from "./ProjectArt";

// Ventana con barra de tres puntos y nombre de archivo mono, y la ilustración del proyecto.
const ProjectPanel = ({ id, file }) => (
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
  </div>
);

export default ProjectPanel;
