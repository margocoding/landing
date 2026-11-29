import { activeContacts } from "@/data/site";
import { TrackedLink, goalForContact } from "@/components/ui/TrackedLink";

export function ContactList() {
  const list = activeContacts();
  if (list.length === 0) {
    return <p className="empty">Контактные данные пока не добавлены. Воспользуйтесь формой заявки.</p>;
  }
  return (
    <ul className="contact-list">
      {list.map((c) => (
        <li key={c.key}>
          <TrackedLink href={c.href as string} goal={goalForContact(c.key)} className="contact-row">
            <span>{c.label}</span>
            <span className="muted">{c.display ?? ""}</span>
          </TrackedLink>
        </li>
      ))}
    </ul>
  );
}
