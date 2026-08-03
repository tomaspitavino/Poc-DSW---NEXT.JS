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
              Tomás e Ignacio integrantes del grupo NEXT.js de la materia de Desarrollo Web. Esperamos que el proyecto cumpla con sus expectativas y estamos abiertos a cualquier comentario o sugerencia que pueda tener.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}