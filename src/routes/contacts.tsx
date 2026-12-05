import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/Blocks";
import { LeadForm } from "@/components/site/LeadForm";
import { SITE } from "@/config/site";
import { whatsappUrl, onWhatsappClick } from "@/lib/whatsapp";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contacts")({
  head: () => seo({ title: "Контакты WALLERA — стеновые панели в Алматы", description: "Свяжитесь с WALLERA: консультация, расчёт стоимости, образцы и монтаж декоративных панелей в Алматы.", path: "/contacts" }),
  component: Contacts,
});

function Contacts() {
  return (
    <>
      <PageHero crumbs={[{ label: "Контакты" }]} eyebrow="Контакты" title="Свяжитесь с нами" text="Ответим на вопросы, подберём коллекцию и подготовим расчёт." />
      <section className="container-x pb-24 grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-6">
          <Item k="Телефон"><a href={SITE.phoneHref}>{SITE.phoneDisplay}</a></Item>
          <Item k="WhatsApp"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{SITE.phoneDisplay}</a></Item>
          <Item k="Адрес"><span className="text-xl">{SITE.address}</span></Item>
          {SITE.hours && <Item k="Часы работы">{SITE.hours}</Item>}
          <Item k="БИН">{SITE.legal.bin}</Item>
          <div className="flex flex-wrap gap-3 pt-4">
            <Button asChild variant="whatsapp" size="lg"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" onClick={onWhatsappClick("contacts")}>Написать в WhatsApp</a></Button>
            <Button asChild variant="outline" size="lg"><a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></Button>
          </div>
        </div>
        <LeadForm type="estimate" source="contacts" title="Заявка" />
      </section>
    </>
  );
}

function Item({ k, children }: { k: string; children: React.ReactNode }) {
  return <div className="border-t border-border pt-4"><div className="eyebrow mb-2">{k}</div><div className="display text-2xl">{children}</div></div>;
}
