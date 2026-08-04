export const dynamic = "force-dynamic";


export default async function ServerClock() {


  const response = await fetch(
    "http://localhost:3000/api/time",
    {
      cache: "no-store",
    }
  );


  const data = await response.json();



  return (
    <article className="project-card">

      <h3>
        Server Rendering
      </h3>


      <p>
        Esta información fue obtenida
        desde una API en el servidor.
      </p>


      <strong>
        {data.time}
      </strong>


      <div className="tag-row" style={{ marginTop: "1rem" }}>

        <span className="tag">
          Server
        </span>


        <span className="tag">
          API
        </span>

      </div>

    </article>
  );
}