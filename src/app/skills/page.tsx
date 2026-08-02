import { skills } from "@/lib/site-data";

export default function SkillsPage() {
  return (
    <section className="page-stack">
      <div className="section card">
        <div className="section-heading">
          <span className="eyebrow">Skills</span>
          <h1>Herramientas y capacidades que queremos demostrar</h1>
          <p className="lead compact">
            La lista combina habilidades técnicas y de trabajo colaborativo para que el portfolio se vea completo.
          </p>
        </div>

        <div className="pill-cloud">
          {skills.map((skill) => (
            <span className="tag large" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="section card highlight">
        <div className="section-heading">
          <span className="eyebrow">Trabajo en equipo</span>
          <h2>Además de código, hay organización</h2>
        </div>

        <p>
          El proyecto también busca comunicar coordinación, criterio visual y capacidad de explicar decisiones técnicas
          con un relato claro.
        </p>
      </div>
    </section>
  );
}