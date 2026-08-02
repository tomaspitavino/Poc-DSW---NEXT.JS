import { projects } from "@/lib/site-data";

export default function ProyectosPage() {
  return (
    <section className="page-stack">
      <div className="section card">
        <div className="section-heading">
          <span className="eyebrow">Proyectos</span>
          <h1>Trabajo personal y práctica técnica</h1>
          <p className="lead compact">
            Los proyectos se presentan como ejemplos de lo que el equipo podría construir en un contexto académico y
            de práctica continua.
          </p>
        </div>

        <div className="grid three-up">
          {projects.map((project) => (
            <article className="project-card tall" key={project.name}>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <div className="tag-row">
                {project.stack.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="section card highlight">
        <div className="section-heading">
          <span className="eyebrow">Objetivo</span>
          <h2>Mostrar criterio, no solo pantallas</h2>
        </div>

        <p>
          Cada proyecto sirve para explicar decisiones de arquitectura, organización de componentes y presentación del
          contenido. Eso ayuda a que el portfolio sea más que una galería de imágenes.
        </p>
      </div>
    </section>
  );
}