import { FAQ } from "@/data/faq";
import { KWORK_PROFILE } from "@/data/site";
import { JsonLd } from "@/lib/seo/jsonld";

export function Faq() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section id="faq" className="section section--tight" aria-labelledby="faq-title">
      <JsonLd data={ld} />
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="h2">Частые вопросы перед заказом</h2>
        </div>
        <div className="faq reveal">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>
                {f.a}
                {f.q.includes("Kwork") && (
                  <>
                    {" "}
                    <a href={KWORK_PROFILE} target="_blank" rel="noopener noreferrer">Профиль на Kwork ↗</a>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
