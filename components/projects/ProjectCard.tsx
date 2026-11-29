import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

const SPAN: Record<Project["size"], string> = {
  lg: "col-4 d-7 project--lg",
  md: "col-2 d-5",
  sm: "col-4 d-12",
};

export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <Link href={`/projects/${p.slug}`} className={`card card--link project reveal ${SPAN[p.size]}`}>
      <div className="project__top">
        {p.screenshots?.[0] ? (
          <div className="project__cover">
            <Image src={p.screenshots[0].src} alt={p.screenshots[0].alt} width={p.screenshots[0].width} height={p.screenshots[0].height} sizes="(min-width:1040px) 60vw, 100vw" />
          </div>
        ) : (
          <div className="placeholder-cover" aria-hidden="true">скриншот будет добавлен</div>
        )}
        <p className="eyebrow">{p.category}</p>
        <h3 className="h3">{p.title}</h3>
        <p className="muted">{p.summary}</p>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <ul className="chips" aria-label="Технологии">
          {p.stack.map((s) => <li key={s} className="chip">{s}</li>)}
        </ul>
        <span className="arrow" aria-hidden="true">→</span>
      </div>
    </Link>
  );
}
