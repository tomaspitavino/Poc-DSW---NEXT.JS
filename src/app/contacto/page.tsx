import { contactLinks } from "@/lib/site-data";

export default function ContactoPage() {
  return (
    <section className="page-stack">
      <div className="section card">
        <div className="section-heading">
          <span className="eyebrow">Contacto</span>
          <h1>Canales para presentar el proyecto</h1>
          <p className="lead compact">
            Para una entrega académica alcanza con dejar datos visibles y una forma simple de contacto.
          </p>
        </div>

        <div className="grid two-up contact-grid">
          <div className="contact-card">
            {contactLinks.map((item) => (
              <div key={item.label} className="contact-row">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>

          <div className="contact-card">
            <h2>Mensaje final</h2>
            <p>
              Tomás e Ignacio presentan un portfolio simple, prolijo y bien organizado, con una base realista para
              seguir agregando proyectos o secciones en el futuro.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}