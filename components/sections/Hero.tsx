import Image from "next/image";
import { SITE } from "@/data/site";
import { reviewStats } from "@/data/reviews";
import { TrackedLink } from "@/components/ui/TrackedLink";

const STACK = ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "PostgreSQL", "Prisma", "Docker"];

export function Hero() {
  const s = reviewStats();
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__main">
          <p className="eyebrow rise">{SITE.name} · {SITE.role}</p>
          <h1 id="hero-title" className="h1 rise rise-2">Веб-приложения и API под ключ</h1>
          <p className="lead rise rise-3">
            Проектирую, разрабатываю и запускаю: интерфейс на React и Next.js, серверную часть на
            Node.js и NestJS, базу данных и деплой. Один исполнитель на весь цикл.
          </p>
          <div className="hero__actions rise rise-3">
            <TrackedLink href="/#form" className="btn btn--primary" goal="cta_click">Обсудить проект</TrackedLink>
            <TrackedLink href="/#reviews" className="btn btn--ghost">Читать отзывы</TrackedLink>
          </div>
          <p className="proof-line rise rise-3">
            <span><b>{s.count}</b> отзывов на Kwork</span>
            <span>средняя оценка <b>{s.avg.toFixed(1)}</b> из 5</span>
          </p>
          <ul className="chips" aria-label="Основной стек">
            {STACK.map((t, i) => (
              <li key={t} className={i < 3 ? "chip chip--accent" : "chip"}>{t}</li>
            ))}
          </ul>
        </div>

        <div className="hero__side rise rise-3">
          <figure className="photo" style={{ margin: 0 }}>
            <Image
              src="/images/danil-bashirov.jpg"
              alt="Danil Bashirov, fullstack-разработчик"
              width={640}
              height={640}
              priority
              sizes="(min-width: 1040px) 40vw, 100vw"
            />
            <figcaption className="photo__cap">
              <strong>{SITE.name}</strong>
              <span>{SITE.role}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
