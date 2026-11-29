import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function ProjectsSection() {
  return (
    <section id="projects" className="section section--tight" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Projects</p>
          <h2 id="projects-title" className="h2">Проекты</h2>
          <p className="lead">Описание вклада в каждом кейсе — только подтверждённое.</p>
        </div>
        <div className="bento">
          {PROJECTS.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
        <p style={{ marginTop: 24 }}><Link href="/projects" className="btn btn--ghost">Все проекты</Link></p>
      </div>
    </section>
  );
}
