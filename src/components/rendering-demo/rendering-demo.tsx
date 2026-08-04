import { Suspense } from "react";

import StaticCard from "./static-card";
import ServerClock from "./server-clock";
import ClientClock from "./client-clock";


export default function RenderingDemo() {

  return (
    <section className="section card">

      <div className="grid three-up">

        <StaticCard />


        <Suspense fallback={
          <article className="project-card">
            Loading server...
          </article>
        }>
          <ServerClock />
        </Suspense>


        <ClientClock />

      </div>

    </section>
  );
}