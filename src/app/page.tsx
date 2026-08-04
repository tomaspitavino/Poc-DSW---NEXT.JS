import Link from "next/link";

import { nextFeatures, projects, team } from "@/lib/site-data";
import RenderingDemo from "@/components/rendering-demo/rendering-demo";

export default function HomePage() {
  return (
    <div className="page-stack">
      <section className="hero card">
        <div className="hero-copy">
          <span className="eyebrow">Portafolio de equipo</span>
          <h1>
            Tomás e Ignacio construyen un portfolio simple, claro y pensado para demostrar Next.js.
          </h1>
          <p className="lead">
            La propuesta toma la estructura de una landing de referencia y la adapta a un equipo ficticio que presenta
            proyectos, habilidades y conceptos clave del framework.
          </p>

          <div className="hero-actions">
            <Link className="button primary" href="/proyectos">
              Ver proyectos
            </Link>
            <Link className="button secondary" href="/nextjs">
              Ver Next.js
            </Link>
          </div>
        </div>

        <div className="hero-panel">
          <div className="stat-grid">
            <article className="mini-card">
              <strong>2</strong>
              <span>integrantes</span>
            </article>
            <article className="mini-card">
              <strong>6</strong>
              <span>secciones clave</span>
            </article>
            <article className="mini-card">
              <strong>1</strong>
              <span>sitio unificado</span>
            </article>
          </div>
          <div className="feature-note">
            <p>Lo mejor de Next.js para este trabajo</p>
            <ul>
              {nextFeatures.slice(0, 3).map((feature) => (
                <li key={feature.title}>{feature.title}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
        <div>
        <RenderingDemo />
      </div>
      <section className="section card">
        <div className="section-heading">
          <span className="eyebrow">Equipo</span>
          <h2>Dos perfiles, un mismo proyecto</h2>
        </div>

        <div className="grid two-up">
          {team.map((member) => (
            <article className="info-card" key={member.name}>
              <h3>{member.name}</h3>
              <p className="muted">{member.role}</p>
              <p>{member.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section card">
        <div className="section-heading">
          <span className="eyebrow">Proyectos</span>
          <h2>Ideas personales para mostrar práctica</h2>
        </div>

        <div className="grid three-up">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <h3>{project.name}</h3>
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
      </section>
    </div>
  );
}