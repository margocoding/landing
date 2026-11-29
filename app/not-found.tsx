import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container section">
      <div className="section-head">
        <p className="eyebrow">404</p>
        <h1 className="h2">Страница не найдена</h1>
        <p className="lead">Возможно, ссылка устарела или адрес введён с ошибкой.</p>
        <p><Link href="/" className="btn btn--primary">На главную</Link></p>
      </div>
    </div>
  );
}
