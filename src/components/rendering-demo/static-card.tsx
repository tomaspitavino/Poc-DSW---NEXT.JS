export const dynamic = "force-static";


const buildDate = new Date().toLocaleString("es-AR");


export default function StaticCard() {

  return (
    <article className="project-card">

      <h3>
        Static Generation
      </h3>


      <p>
        Este contenido fue generado durante
        el build del proyecto.
      </p>


      <strong>
        {buildDate}
      </strong>


      <div className="tag-row" style={{ marginTop: "1rem" }}>
        <span className="tag">
          Build time
        </span>

        <span className="tag">
          No request
        </span>
      </div>

    </article>
  );
}