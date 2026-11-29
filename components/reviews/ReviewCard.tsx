"use client";

import Link from "next/link";
import { useState } from "react";
import type { Review } from "@/data/reviews";
import { KWORK_PROFILE } from "@/data/site";

const LONG = 240;

const fmt = (iso: string) => {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
};

export function ReviewCard({ review: r, projectTitle }: { review: Review; projectTitle?: string }) {
  const long = r.text.length > LONG;
  const [expanded, setExpanded] = useState(false);

  return (
    <figure className="card review" style={{ margin: 0 }}>
      <div className="review__head">
        <strong>{r.author}</strong>
        <span className="stars" aria-label={`Оценка ${r.rating} из 5`}>★ {r.rating}/5</span>
      </div>
      <p className="review__order">{r.order}</p>
      {/* Полный текст всегда в HTML; сокращение — только через CSS */}
      <blockquote className="review__text" data-clamped={long && !expanded}>{r.text}</blockquote>
      {long && (
        <button type="button" className="link-btn" aria-expanded={expanded} onClick={() => setExpanded((v) => !v)}>
          {expanded ? "Свернуть" : "Читать полностью"}
        </button>
      )}
      <figcaption className="review__foot">
        <span>
          <time dateTime={r.date}>{fmt(r.date)}</time> ·{" "}
          <a href={KWORK_PROFILE} target="_blank" rel="noopener noreferrer">{r.source}</a>
        </span>
        {r.projectSlug && (
          <Link href={`/projects/${r.projectSlug}`}>Посмотреть проект{projectTitle ? ` ${projectTitle}` : ""} →</Link>
        )}
      </figcaption>
    </figure>
  );
}
