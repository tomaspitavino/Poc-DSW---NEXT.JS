import { nextFeatures } from "@/lib/site-data";

export default function NextJsPage() {
  return (
    <section className="page-stack">
      <div className="section card">
        <div className="section-heading">
          <span className="eyebrow">Next.js</span>
          <h1>Características del framework que se muestran en el sitio</h1>
          <p className="lead compact">
            Esta pestaña está pensada para explicar de forma clara por qué Next.js es una buena base para un portfolio
            moderno y ordenado.
          </p>
        </div>

        <div className="grid two-up feature-grid">
          {nextFeatures.map((feature) => (
            <article className="info-card" key={feature.title}>
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="section card">
        <div className="section-heading">
          <span className="eyebrow">Ventajas</span>
          <h2>Por qué elegir Next para esta propuesta</h2>
        </div>

        <div className="list-grid">
          <p>Separación por páginas y componentes reutilizables.</p>
          <p>Buen punto de partida para crecer hacia un sitio real.</p>
          <p>Capacidad de mostrar contenido técnico de manera prolija.</p>
        </div>
      </div>
    </section>
  );
}