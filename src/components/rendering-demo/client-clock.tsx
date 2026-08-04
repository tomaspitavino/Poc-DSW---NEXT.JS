"use client";

import { useEffect, useState } from "react";


export default function ClientClock() {

  const [time, setTime] = useState("");
  const [clicks, setClicks] = useState(0);


  useEffect(() => {

    const update = () => {
      setTime(
        new Date().toLocaleTimeString("es-AR")
      );
    };


    update();

    const interval = setInterval(update, 1000);


    return () => clearInterval(interval);

  }, []);


  return (
    <article className="project-card">

      <h3>Client Rendering</h3>

      <p>
        Este contenido vive en el navegador
        y React puede actualizarlo sin pedir
        una nueva página al servidor.
      </p>


      <strong>
        {time}
      </strong>


      <p>
        Contador de Clicks: {clicks}
      </p>


      <button
        className="button primary"
        onClick={() => setClicks(clicks + 1)}
      style={{ marginBottom: "1rem" }}>
        Clickeame
      </button>


      <div className="tag-row">
        <span className="tag">Browser</span>
        <span className="tag">useState</span>
      </div>

    </article>
  );
}