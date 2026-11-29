import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "@/data/projects";
import { reviewsNewestFirst } from "@/data/reviews";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { JsonLd, breadcrumbLd, projectLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) return {};
  return buildMetadata({ title: `${p.title} — кейс`, description: p.summary, path: `/projects/${p.slug}` });
}

const Pending = () => <p className="muted">Раздел будет заполнен после подтверждения данных.</p>;

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  // Только отзывы с подтверждённой связью с проектом
  const related = reviewsNewestFirst().filter((r) => r.projectSlug === p.slug);

  return (
    <article className="container section">
      <JsonLd data={projectLd(p)} />
      <JsonLd data={breadcrumbLd([
        { name: "Главная", path: "/" },
        { name: "Проекты", path: "/projects" },
        { name: p.title, path: `/projects/${p.slug}` },
      ])} />

      <nav className="crumbs" aria-label="Хлебные крошки">
        <Link href="/">Главная</Link> / <Link href="/projects">Проекты</Link> / {p.title}
      </nav>

      <header className="section-head">
        <p className="eyebrow">{p.category}</p>
        <h1 className="h1" style={{ fontSize: "clamp(36px, 6vw, 64px)" }}>{p.title}</h1>
        <p className="lead">{p.summary}</p>
        {p.needsConfirmation && (
          <p className="notice notice--ok">Кейс в работе: состав и объём работ уточняются.</p>
        )}
      </header>

      <div className="bento">
        <section className="card col-4 d-8 case-block" aria-labelledby="c-desc">
          <h2 id="c-desc" className="h3">Описание продукта</h2>
          {p.description ? <p>{p.description}</p> : <Pending />}
          <h2 className="h3" style={{ marginTop: 12 }}>Задача и контекст</h2>
          {p.context ? <p>{p.context}</p> : <Pending />}
        </section>

        <section className="card card--flat col-2 d-4 case-block" aria-labelledby="c-resp">
          <h2 id="c-resp" className="h3">Зона ответственности</h2>
          {p.responsibility ? <p>{p.responsibility}</p> : <Pending />}
        </section>

        <section className="card col-2 d-6 case-block" aria-labelledby="c-feat">
          <h2 id="c-feat" className="h3">Реализованные функции</h2>
          {p.features.length ? <ul className="ticks">{p.features.map((f) => <li key={f}>{f}</li>)}</ul> : <Pending />}
        </section>

        <section className="card col-2 d-6 case-block" aria-labelledby="c-tech">
          <h2 id="c-tech" className="h3">Технические решения</h2>
          {p.technical.length ? <ul className="ticks">{p.technical.map((f) => <li key={f}>{f}</li>)}</ul> : <Pending />}
        </section>

        <section className="card card--flat col-2 d-4 case-block" aria-labelledby="c-arch">
          <h2 id="c-arch" className="h3">Архитектура</h2>
          {p.architecture ? <p>{p.architecture}</p> : <Pending />}
        </section>

        <section className="card col-2 d-4 case-block" aria-labelledby="c-stack">
          <h2 id="c-stack" className="h3">Стек</h2>
          {p.stack.length ? (
            <ul className="chips">{p.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
          ) : <Pending />}
        </section>

        <section className="card col-2 d-4 case-block" aria-labelledby="c-res">
          <h2 id="c-res" className="h3">Результат</h2>
          {p.result ? <p>{p.result}</p> : <Pending />}
        </section>

        <section className="col-4" aria-labelledby="c-shots">
          <h2 id="c-shots" className="h3" style={{ marginBottom: 16 }}>Скриншоты</h2>
          {p.screenshots.length ? (
            <div className="bento">
              {p.screenshots.map((s) => (
                <div key={s.src} className="project__cover col-2 d-6">
                  <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width:1040px) 50vw, 100vw" />
                </div>
              ))}
            </div>
          ) : <p className="empty">Скриншоты будут добавлены.</p>}
        </section>
      </div>

      {related.length > 0 && (
        <section style={{ marginTop: 48 }} aria-labelledby="c-rev">
          <h2 id="c-rev" className="h3" style={{ marginBottom: 16 }}>Отзывы по проекту</h2>
          <div className="masonry">
            {related.map((r) => <ReviewCard key={r.id} review={r} />)}
          </div>
        </section>
      )}

      <div className="hero__actions" style={{ marginTop: 40 }}>
        {p.url && <TrackedLink href={p.url} className="btn btn--ghost">Открыть проект ↗</TrackedLink>}
        <TrackedLink href="/#form" className="btn btn--primary" goal="cta_click">Обсудить проект</TrackedLink>
      </div>
    </article>
  );
}
