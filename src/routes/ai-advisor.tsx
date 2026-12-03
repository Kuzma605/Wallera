import { createFileRoute, Link } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { IMG } from "@/data/images";
import { whatsappUrl, onWhatsappClick } from "@/lib/whatsapp";
import { LeadForm } from "@/components/site/LeadForm";

/**
 * Подбор панелей по фото.
 * Автоматический AI-подбор отключён при переезде с Lovable (шлюз ai.gateway.lovable.dev
 * работает только на хостинге Lovable). Код прежней версии — в истории git
 * (src/lib/advisor.server.ts); чтобы вернуть, подключите свой ключ OpenAI/Gemini.
 */
export const Route = createFileRoute("/ai-advisor")({
  head: () =>
    seo({
      title: "Подбор стеновых панелей по фото комнаты — WALLERA, Алматы",
      description:
        "Пришлите фото комнаты в WhatsApp — дизайнер WALLERA подберёт декоративные стеновые панели под ваш интерьер, свет и мебель и подскажет, какую стену отделать.",
      path: "/ai-advisor",
    }),
  component: AdvisorPage,
});

const STEPS = [
  {
    t: "Сфотографируйте стену",
    d: "Снимите комнату целиком при дневном свете, чтобы было видно мебель и окна.",
  },
  {
    t: "Отправьте фото в WhatsApp",
    d: "Напишите, какой стиль нравится: светлое дерево, камень, бетон, тёмный акцент.",
  },
  {
    t: "Получите подборку",
    d: "Дизайнер предложит 1–3 коллекции, подскажет, какую зону отделать, и посчитает листы.",
  },
];

const PHOTO_MESSAGE =
  "Здравствуйте! Хочу подобрать стеновые панели по фото комнаты. Отправляю фото. Стиль, который нравится: ";

function AdvisorPage() {
  return (
    <>
      <section className="container-x section-y">
        <p className="eyebrow">Подбор по фото</p>
        <h1 className="display mt-4 text-5xl md:text-7xl">Подберём панели по фото вашей комнаты</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Пришлите фото стены или комнаты в WhatsApp и опишите, какой стиль вам нравится. Дизайнер
          WALLERA предложит подходящие коллекции и подскажет, как их лучше разместить.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div className="space-y-8">
            <ol className="space-y-6">
              {STEPS.map((s, i) => (
                <li key={s.t} className="grid grid-cols-[40px_1fr] gap-4">
                  <span className="display text-3xl text-muted-foreground">{i + 1}</span>
                  <div>
                    <h2 className="text-lg font-medium">{s.t}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a
              href={whatsappUrl(PHOTO_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onWhatsappClick("photo_advisor")}
              className="inline-flex h-12 items-center justify-center rounded-sm bg-primary px-8 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Отправить фото в WhatsApp
            </a>
            <p className="text-xs text-muted-foreground">
              Подбор бесплатный. Также можно сразу{" "}
              <Link to="/catalog" className="underline underline-offset-4">
                посмотреть каталог
              </Link>{" "}
              или{" "}
              <Link to="/calculator" className="underline underline-offset-4">
                рассчитать количество листов
              </Link>
              .
            </p>
          </div>
          <img
            src={IMG.samples}
            alt="Образцы фактур стеновых панелей WALLERA"
            className="aspect-[4/3] w-full rounded-sm object-cover"
            loading="lazy"
          />
        </div>
      </section>

      <section className="bg-sand/50 section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Удобнее без WhatsApp?</p>
            <h2 className="display mt-4 text-4xl md:text-5xl">Оставьте контакты</h2>
            <p className="mt-4 text-muted-foreground">
              Дизайнер перезвонит, уточнит размеры стены и подготовит подборку и смету.
            </p>
          </div>
          <LeadForm type="estimate" source="photo_advisor" />
        </div>
      </section>
    </>
  );
}
