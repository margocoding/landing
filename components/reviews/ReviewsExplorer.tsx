"use client";

import { useMemo, useState } from "react";
import type { Review } from "@/data/reviews";
import { ReviewCard } from "./ReviewCard";

interface Props {
  /** Уже отсортированы от новых к старым */
  reviews: Review[];
  projects: { slug: string; title: string }[];
}

export function ReviewsExplorer({ reviews, projects }: Props) {
  const [project, setProject] = useState("all");
  const [author, setAuthor] = useState("all");

  const authors = useMemo(() => {
    const m = new Map<string, number>();
    reviews.forEach((r) => m.set(r.author, (m.get(r.author) ?? 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [reviews]);

  const filtered = reviews.filter(
    (r) =>
      (project === "all" || (project === "none" ? !r.projectSlug : r.projectSlug === project)) &&
      (author === "all" || r.author === author),
  );
  const title = (slug: string | null) => projects.find((p) => p.slug === slug)?.title;
  const dirty = project !== "all" || author !== "all";

  return (
    <>
      <div className="filters">
        <div className="field">
          <label htmlFor="f-project">Проект</label>
          <select id="f-project" className="input" value={project} onChange={(e) => setProject(e.target.value)}>
            <option value="all">Все проекты</option>
            {projects.map((p) => (
              <option key={p.slug} value={p.slug}>{p.title}</option>
            ))}
            <option value="none">Без привязки к проекту</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-author">Заказчик</label>
          <select id="f-author" className="input" value={author} onChange={(e) => setAuthor(e.target.value)}>
            <option value="all">Все заказчики</option>
            {authors.map(([a, n]) => (
              <option key={a} value={a}>{a} ({n})</option>
            ))}
          </select>
        </div>
        {dirty && (
          <button type="button" className="btn btn--ghost" onClick={() => { setProject("all"); setAuthor("all"); }}>
            Сбросить
          </button>
        )}
      </div>

      <p className="result-line" aria-live="polite">
        Показано {filtered.length} из {reviews.length}. Сначала новые.
      </p>

      {filtered.length === 0 ? (
        <p className="empty">По выбранным фильтрам отзывов нет.</p>
      ) : (
        <div className="masonry">
          {filtered.map((r) => (
            <ReviewCard key={r.id} review={r} projectTitle={title(r.projectSlug)} />
          ))}
        </div>
      )}
    </>
  );
}
