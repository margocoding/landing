import { SERVICES } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="section section--tight" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Services</p>
          <h2 id="services-title" className="h2">Чем могу быть полезен</h2>
        </div>
        <div className="bento">
          {SERVICES.map((s, i) => {
            const span = i === 0 ? "col-3 d-7" : i === 1 ? "col-3 d-5" : i === 2 ? "col-3 d-5" : "col-3 d-7";
            return (
              <article key={s.id} className={`card reveal ${span} ${i === 2 ? "card--flat" : ""}`}>
                <h3 className="h3">{s.title}</h3>
                <p className="muted" style={{ marginTop: 8 }}>{s.benefit}</p>
                <ul className="ticks" style={{ marginTop: 16 }}>
                  {s.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
