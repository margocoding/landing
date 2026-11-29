import { ContactList } from "@/components/sections/ContactList";
import { LeadForm } from "@/components/forms/LeadForm";
import { JsonLd, breadcrumbLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Контакты",
  description: "Связаться с Danil Bashirov: оставьте заявку или напишите напрямую.",
  path: "/contacts",
});

export default function ContactsPage() {
  return (
    <div className="container section">
      <JsonLd data={breadcrumbLd([{ name: "Главная", path: "/" }, { name: "Контакты", path: "/contacts" }])} />
      <div className="section-head">
        <p className="eyebrow">Contacts</p>
        <h1 className="h2">Обсудим ваш проект</h1>
        <p className="lead">Опишите задачу — отвечу и предложу следующий шаг.</p>
      </div>
      <div className="bento">
        <section id="form" className="card col-4 d-7" aria-labelledby="form-title">
          <h2 id="form-title" className="h3" style={{ marginBottom: 20 }}>Заявка</h2>
          <LeadForm />
        </section>
        <section className="card card--flat col-4 d-5" aria-labelledby="direct-title">
          <h2 id="direct-title" className="h3" style={{ marginBottom: 20 }}>Напрямую</h2>
          <ContactList />
        </section>
      </div>
    </div>
  );
}
