import { reviewStats } from "@/data/reviews";
import { KWORK_PROFILE } from "@/data/site";
import { TrackedLink } from "@/components/ui/TrackedLink";

export function TrustBar() {
  const s = reviewStats();
  return (
    <section className="section section--tight" aria-label="Результаты работы в цифрах" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="bento">
          <div className="card col-2 d-3 reveal">
            <p className="stat">{s.count}</p>
            <p className="stat-label">текстовых отзывов заказчиков</p>
          </div>
          <div className="card col-2 d-3 reveal">
            <p className="stat">{s.avg.toFixed(1)}<span className="muted" style={{ fontSize: "0.5em" }}> / 5</span></p>
            <p className="stat-label">средняя оценка</p>
          </div>
          <div className="card col-2 d-3 reveal">
            <p className="stat">{s.repeatCustomers}</p>
            <p className="stat-label">заказчиков обращались повторно</p>
          </div>
          <div className="card card--accent col-2 d-3 reveal" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <p className="stat">{s.firstYear ? `с ${s.firstYear}` : "Kwork"}</p>
            <p className="stat-label muted">отзывы на Kwork</p>
            <TrackedLink href={KWORK_PROFILE} goal="kwork_click" className="card__cta" style={{ color: "inherit", textDecoration: "underline" }}>
              Профиль на Kwork ↗
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
