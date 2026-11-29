import Link from "next/link";
import { featuredReviews, reviewStats } from "@/data/reviews";
import { PROJECTS } from "@/data/projects";
import { KWORK_PROFILE } from "@/data/site";
import { ReviewCard } from "@/components/reviews/ReviewCard";

export function ReviewsSection() {
  const items = featuredReviews();
  const s = reviewStats();
  const title = (slug: string | null) => PROJECTS.find((p) => p.slug === slug)?.title;
  return (
    <section id="reviews" className="section section--tight" aria-labelledby="reviews-title">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Reviews</p>
          <h2 id="reviews-title" className="h2">Что говорят заказчики</h2>
          <p className="lead">
            Отзывы с Kwork: {s.count} текстовых, средняя оценка {s.avg.toFixed(1)} из 5.
          </p>
        </div>
        {items.length === 0 ? (
          <p className="empty">Отзывы скоро появятся.</p>
        ) : (
          <div className="masonry">
            {items.map((r) => (
              <ReviewCard key={r.id} review={r} projectTitle={title(r.projectSlug)} />
            ))}
          </div>
        )}
        <div className="hero__actions" style={{ marginTop: 12 }}>
          <Link href="/reviews" className="btn btn--primary">Все отзывы</Link>
          <a href={KWORK_PROFILE} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">Профиль на Kwork ↗</a>
        </div>
      </div>
    </section>
  );
}
