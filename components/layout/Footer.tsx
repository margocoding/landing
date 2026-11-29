import Link from "next/link";
import { NAV, FOOTER_LEGAL } from "@/data/navigation";
import { SITE, activeContacts } from "@/data/site";
import { TrackedLink, goalForContact } from "@/components/ui/TrackedLink";

export function Footer() {
  const contacts = activeContacts();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <p className="h3">{SITE.name}</p>
            <p className="muted">{SITE.role}</p>
          </div>
          <nav aria-label="Разделы сайта">
            <h2>Разделы</h2>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Контакты</h2>
            <ul>
              {contacts.length === 0 && <li className="muted">Скоро появятся</li>}
              {contacts.map((c) => (
                <li key={c.key}>
                  <TrackedLink href={c.href as string} goal={goalForContact(c.key)}>{c.label}</TrackedLink>
                </li>
              ))}
              <li><Link href="/#form">Форма заявки</Link></li>
            </ul>
          </div>
          <div>
            <h2>Документы</h2>
            <ul>
              {FOOTER_LEGAL.map((n) => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <span>bashirov.tech</span>
        </div>
      </div>
    </footer>
  );
}
