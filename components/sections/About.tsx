export function About() {
  return (
    <section id="about" className="section section--tight" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">About</p>
          <h2 id="about-title" className="h2">Кто будет делать вашу задачу</h2>
        </div>
        <div className="bento reveal">
          <div className="card col-4 d-7 row-2">
            <p className="lead" style={{ color: "var(--text)" }}>
              Я fullstack-разработчик. Работаю над коммерческими и freelance-проектами: делаю
              интерфейсы, серверную логику и API, проектирую базы данных.
            </p>
            <p className="muted" style={{ marginTop: 16 }}>
              Умею разбираться в чужих кодовых базах, поддерживать и развивать существующие
              продукты, а не только писать новое с нуля.
            </p>
          </div>
          <div className="card card--flat col-4 d-5">
            <h3 className="h3">Подход</h3>
            <p className="muted" style={{ marginTop: 8 }}>
              Сначала разбираюсь в задаче и фиксирую требования, затем проектирую решение и
              реализую его небольшими проверяемыми шагами.
            </p>
          </div>
          <div className="card card--accent col-2 d-3">
            <h3 className="h3">Frontend + Backend</h3>
            <p className="muted" style={{ marginTop: 8 }}>Один исполнитель на обе стороны продукта.</p>
          </div>
          <div className="card col-2 d-2">
            <h3 className="h3">Код</h3>
            <p className="muted" style={{ marginTop: 8 }}>Внимание к архитектуре и качеству.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
