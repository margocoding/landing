import { LeadForm } from "@/components/forms/LeadForm";
import { ContactList } from "@/components/sections/ContactList";

const STEPS = [
  "Я читаю заявку и при необходимости уточняю детали.",
  "Мы обсуждаем задачу и согласуем объём, сроки и решение.",
  "После согласования начинаю разработку.",
];

export function FormSection() {
  return (
    <section id="form" className="section section--tight" aria-labelledby="form-title">
      <div className="container">
        <div className="bento">
          <div className="card card--accent col-4 d-5 reveal" style={{ alignContent: "start", display: "grid", gap: 16 }}>
            <p className="eyebrow" style={{ color: "inherit", opacity: 0.8 }}>Следующий шаг</p>
            <h2 id="form-title" className="h2">Есть идея или задача?</h2>
            <p className="lead" style={{ color: "inherit", opacity: 0.85 }}>
              Обсудим ваш проект и подберём подходящее техническое решение.
            </p>
            <ol className="next-steps">
              {STEPS.map((t, i) => (
                <li key={t}>
                  <span className="num-badge" style={{ background: "color-mix(in srgb, var(--accent-ink) 18%, transparent)", color: "inherit" }}>{i + 1}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
            <div style={{ marginTop: 8, color: "var(--text)" }}>
              <ContactList />
            </div>
          </div>
          <div className="card col-4 d-7 reveal">
            <h3 className="h3" style={{ marginBottom: 20 }}>Оставить заявку</h3>
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
