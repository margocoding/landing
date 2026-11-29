const STEPS = [
  ["Обсуждение задачи", "Изучение потребностей и целей."],
  ["Планирование", "Определение объёма, сроков и технического решения."],
  ["Согласование", "Фиксация требований."],
  ["Разработка", "Реализация функциональности."],
  ["Тестирование", "Проверка качества и исправление ошибок."],
  ["Передача результата", "Деплой, документация и передача проекта."],
] as const;

export function Process() {
  return (
    <section id="process" className="section section--tight" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Work process</p>
          <h2 id="process-title" className="h2">Как проходит работа</h2>
        </div>
        <ol className="bento">
          {STEPS.map(([title, text], i) => (
            <li key={title} className={`card reveal col-2 d-4 ${i % 3 === 0 ? "card--flat" : ""}`}>
              <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="h3" style={{ marginTop: 10 }}>{title}</h3>
              <p className="muted" style={{ marginTop: 6 }}>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
