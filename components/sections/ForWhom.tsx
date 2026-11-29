import { TrackedLink } from "@/components/ui/TrackedLink";

const CASES = [
  {
    title: "Нужен сайт или веб-приложение с нуля",
    text: "Магазин, личный кабинет, внутренний сервис — от структуры и интерфейса до работающего продукта на сервере.",
  },
  {
    title: "Нужна серверная часть и API",
    text: "Backend на Node.js и NestJS, авторизация, бизнес-логика, интеграции со сторонними сервисами.",
  },
  {
    title: "Есть проект, который надо доработать",
    text: "Разберусь в существующем коде, внесу правки, добавлю функциональность или наведу порядок в архитектуре.",
  },
  {
    title: "Проект не работает на хостинге",
    text: "Деплой, перенос, настройка окружения и Docker — чтобы всё стабильно работало вне локальной машины.",
  },
];

export function ForWhom() {
  return (
    <section id="for-whom" className="section section--tight" aria-labelledby="for-title">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Знакомая ситуация?</p>
          <h2 id="for-title" className="h2">С какими задачами ко мне приходят</h2>
        </div>
        <div className="bento">
          {CASES.map((c, i) => (
            <article key={c.title} className={`card card--link reveal col-2 d-6 ${i % 3 === 0 ? "" : "card--flat"}`}>
              <span className="num-badge">{i + 1}</span>
              <h3 className="h3">{c.title}</h3>
              <p className="muted">{c.text}</p>
              <TrackedLink href="/#form" goal="cta_click" className="card__cta">Обсудить эту задачу →</TrackedLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
