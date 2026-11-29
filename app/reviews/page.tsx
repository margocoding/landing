import { reviewsNewestFirst, reviewStats } from "@/data/reviews";
import { PROJECTS } from "@/data/projects";
import { KWORK_PROFILE } from "@/data/site";
import { ReviewsExplorer } from "@/components/reviews/ReviewsExplorer";
import { JsonLd, breadcrumbLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Отзывы заказчиков",
  description: "Отзывы заказчиков с Kwork о работе Danil Bashirov: веб-приложения, backend, доработки проектов.",
  path: "/reviews",
});

export default function ReviewsPage() {
  const s = reviewStats();
  return (
    <div className="container section">
      <JsonLd data={breadcrumbLd([{ name: "Главная", path: "/" }, { name: "Отзывы", path: "/reviews" }])} />
      <div className="section-head">
        <p className="eyebrow">Reviews</p>
        <h1 className="h2">Отзывы заказчиков</h1>
        <p className="lead">
          {s.count} отзывов с Kwork, средняя оценка {s.avg.toFixed(1)} из 5.{" "}
          <a href={KWORK_PROFILE} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "underline" }}>
            Открыть профиль на Kwork ↗
          </a>
        </p>
      </div>
      <ReviewsExplorer
        reviews={reviewsNewestFirst()}
        projects={PROJECTS.map((p) => ({ slug: p.slug, title: p.title }))}
      />
    </div>
  );
}
