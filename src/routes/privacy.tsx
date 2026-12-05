import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Blocks";
import { SITE } from "@/config/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => seo({ title: "Политика конфиденциальности — WALLERA", description: "Политика обработки персональных данных WALLERA.", path: "/privacy" }),
  component: () => (
    <>
      <PageHero crumbs={[{ label: "Политика конфиденциальности" }]} title="Политика конфиденциальности" />
      <section className="container-x pb-24 max-w-3xl space-y-6 text-muted-foreground">
        <p className="rounded-sm border border-wood bg-card p-4 text-foreground">Черновик. Документ должен быть дополнен юридическими реквизитами и проверен юристом в соответствии с Законом РК «О персональных данных и их защите» до запуска сайта.</p>
        <p>Оператор персональных данных: {SITE.legal.company ? `${SITE.legal.company}, ` : ""}БИН {SITE.legal.bin}, {SITE.address}.</p>
        <h2 className="display text-3xl text-foreground">Какие данные мы собираем</h2>
        <p>Имя, номер телефона, город, комментарий и параметры расчёта, которые вы указываете в формах на сайте.</p>
        <h2 className="display text-3xl text-foreground">Цели обработки</h2>
        <p>Связь с вами по заявке, подготовка расчёта и коммерческого предложения.</p>
        <h2 className="display text-3xl text-foreground">Хранение и защита</h2>
        <p>Заявки с сайта передаются менеджерам WALLERA через мессенджер Telegram и доступны только уполномоченным сотрудникам. Если вы пишете нам в WhatsApp, переписка хранится в WhatsApp. Сроки хранения — уточняются.</p>
        <h2 className="display text-3xl text-foreground">Ваши права</h2>
        <p>Вы можете запросить уточнение или удаление своих данных, написав нам в WhatsApp или позвонив по номеру {SITE.phoneDisplay}.</p>
      </section>
    </>
  ),
});
