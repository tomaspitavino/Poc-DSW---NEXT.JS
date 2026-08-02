import { team } from "@/lib/site-data";

export default function EquipoPage() {
  return (
    <section className="page-stack">
      <div className="section card">
        <div className="section-heading">
          <span className="eyebrow">Equipo</span>
          <h1>Quiénes somos y cómo trabajamos</h1>
          <p className="lead compact">
            El sitio está pensado como un portfolio colaborativo: cada integrante tiene un rol claro y el contenido
            muestra una organización simple pero profesional.
          </p>
        </div>

        <div className="grid two-up">
          {team.map((member, index) => (
            <article className="profile-card" key={member.name}>
              <span className="profile-index">0{index + 1}</span>
              <h2>{member.name}</h2>
              <h3>{member.role}</h3>
              <p>{member.bio}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="section card">
        <div className="section-heading">
          <span className="eyebrow">Flujo de trabajo</span>
          <h2>Cómo se reparte el trabajo</h2>
        </div>

        <div className="timeline">
          <article>
            <h3>1. Definición del contenido</h3>
            <p>Se acuerdan las pestañas, el tono del sitio y el mensaje que debe transmitir el portfolio.</p>
          </article>
          <article>
            <h3>2. Estructura en Next.js</h3>
            <p>Se arma el App Router con páginas separadas para demostrar orden y escalabilidad.</p>
          </article>
          <article>
            <h3>3. Diseño y ajuste final</h3>
            <p>Se pule la interfaz, se revisa responsive y se deja una experiencia lista para presentar en clase.</p>
          </article>
        </div>
      </div>
    </section>
  );
}