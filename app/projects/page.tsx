import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { JsonLd, breadcrumbLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Проекты",
  description: "Проекты Danil Bashirov: веб-приложения, лендинги и серверная разработка. Подробные кейсы с описанием вклада.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="container section">
      <JsonLd data={breadcrumbLd([{ name: "Главная", path: "/" }, { name: "Проекты", path: "/projects" }])} />
      <div className="section-head">
        <p className="eyebrow">Projects</p>
        <h1 className="h2">Проекты</h1>
      </div>
      <div className="bento">
        {PROJECTS.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </div>
  );
}
