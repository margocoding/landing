import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ForWhom } from "@/components/sections/ForWhom";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { Process } from "@/components/sections/Process";
import { Faq } from "@/components/sections/Faq";
import { FormSection } from "@/components/sections/FormSection";
import { JsonLd, personLd, websiteLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/data/site";

export const metadata = buildMetadata({
  title: `${SITE.name} — ${SITE.role}`,
  description: SITE.description,
  path: "/",
});

export const dynamic = "force-static";

/**
 * Воронка: внимание (Hero) → доверие (цифры) → узнавание задачи → решение (услуги)
 * → кто за этим стоит → доказательства (проекты, отзывы) → снятие рисков (процесс, FAQ)
 * → действие (форма).
 */
export default function HomePage() {
  return (
    <>
      <JsonLd data={personLd()} />
      <JsonLd data={websiteLd()} />
      <Hero />
      <TrustBar />
      <ForWhom />
      <Services />
      <About />
      <ProjectsSection />
      <ReviewsSection />
      <Process />
      <Faq />
      <FormSection />
    </>
  );
}
