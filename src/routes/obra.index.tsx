import { createFileRoute, Link } from "@tanstack/react-router";
import { series } from "@/data/obra";
import { Reveal } from "@/components/site/Reveal";
import { WorkImage } from "@/components/site/WorkCard";

export const Route = createFileRoute("/obra/")({ component: ObraIndex });

function ObraIndex() {
  return (
    <div className="grid gap-16 sm:grid-cols-2">
      {series.map((s, i) => (
        <Reveal key={s.slug} delay={i * 80} className={i % 2 ? "sm:mt-24" : ""}>
          <Link to="/obra/$serie" params={{ serie: s.slug }} className="group block">
            <WorkImage p={s.piezas[0]!} className="aspect-square" />
            <h2 className="mt-6 text-4xl font-semibold group-hover:text-primary">{s.nombre}</h2>
            <p className="mt-2 text-muted-foreground">{s.intro}</p>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
