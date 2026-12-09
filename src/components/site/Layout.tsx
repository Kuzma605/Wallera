import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/config/site";
import { whatsappUrl, onWhatsappClick } from "@/lib/whatsapp";
import { SOLUTIONS } from "@/data/content";
import { CATEGORIES } from "@/data/products";

/**
 * wide: true — в шапке показывается только на очень широких экранах (2xl), в мобильном меню всегда.
 * menu: true — в шапке не показывается совсем, только в мобильном меню и подвале.
 */
export const NAV: readonly { to: string; label: string; wide?: boolean; menu?: boolean }[] = [
  { to: "/catalog", label: "Каталог" },
  { to: "/bamboo-panels", label: "Бамбуковые панели" },
  { to: "/media-walls", label: "Медиа-стены" },
  { to: "/solutions", label: "Решения" },
  { to: "/installation", label: "Монтаж" },
  { to: "/works", label: "Наши работы", wide: true },
  { to: "/about", label: "О компании", wide: true },
  { to: "/guides", label: "Статьи", menu: true },
  { to: "/ai-advisor", label: "Подбор по фото", menu: true },
  { to: "/designers", label: "Дизайнерам", menu: true },
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center ${className}`} aria-label="WALLERA — на главную">
      <img src="/logo-128.webp" alt="WALLERA — декоративные стеновые панели" width={64} height={64} className="h-12 w-12 rounded-full md:h-14 md:w-14" />
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-6 md:h-20">
        <Logo />
        <nav aria-label="Основная навигация" className="hidden lg:block">
          <ul className="flex items-center gap-6 whitespace-nowrap text-sm">
            {NAV.map((n) => (
              <li key={n.to} className={n.menu ? "hidden" : n.wide ? "hidden 2xl:block" : undefined}>
                <Link to={n.to} className="text-foreground/75 transition-colors hover:text-foreground" activeProps={{ className: "text-foreground" }}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 md:gap-4">
          <a href={SITE.phoneHref} className="hidden items-center gap-2 whitespace-nowrap text-sm xl:flex">
            <Phone className="h-4 w-4" /> {SITE.phoneDisplay}
          </a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" onClick={onWhatsappClick("header")} aria-label="Написать в WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full border border-border hover:border-foreground transition-colors">
            <MessageCircle className="h-4 w-4" />
          </a>
          <Button asChild className="hidden sm:inline-flex">
            <Link to="/calculator">Рассчитать стоимость</Link>
          </Button>
          <button className="flex h-10 w-10 items-center justify-center lg:hidden" onClick={() => setOpen(true)} aria-label="Открыть меню" aria-expanded={open}>
            <Menu />
          </button>
        </div>
      </div>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Меню" className="fixed inset-0 z-50 flex flex-col bg-background fade-up lg:hidden">
          <div className="container-x flex h-16 items-center justify-between">
            <Logo />
            <button onClick={() => setOpen(false)} aria-label="Закрыть меню" className="flex h-10 w-10 items-center justify-center" autoFocus>
              <X />
            </button>
          </div>
          <nav className="container-x flex-1 overflow-y-auto py-8" aria-label="Мобильная навигация">
            <ul className="space-y-1">
              {[...NAV, { to: "/calculator", label: "Калькулятор" }, { to: "/business", label: "Для бизнеса" }, { to: "/contacts", label: "Контакты" }].map((n) => (
                <li key={n.to}>
                  <Link to={n.to} onClick={() => setOpen(false)} className="display block py-2 text-4xl">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="container-x grid gap-3 pb-8">
            <Button asChild size="lg"><Link to="/calculator" onClick={() => setOpen(false)}>Рассчитать стоимость</Link></Button>
            <Button asChild size="lg" variant="outline"><a href={SITE.phoneHref}>{SITE.phoneDisplay}</a></Button>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <img src="/logo-128.webp" alt="WALLERA — декоративные стеновые панели" width={64} height={64} loading="lazy" className="h-14 w-14 rounded-full" />
          <p className="mt-4 max-w-xs text-sm text-ink-foreground/65">Декоративные стеновые панели и интерьерные решения под ключ. Алматы, Казахстан.</p>
          <div className="mt-6 flex gap-3">
            <Button asChild variant="whatsapp" size="sm"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" onClick={onWhatsappClick("footer")}>WhatsApp</a></Button>
            <Button asChild variant="heroOutline" size="sm"><a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></Button>
          </div>
        </div>
        <FooterCol title="Навигация" links={[...NAV, { to: "/calculator", label: "Калькулятор" }]} />
        <FooterCol title="Коллекции" links={CATEGORIES.map((c) => ({ to: "/catalog", label: c.label, search: { category: c.id } }))} />
        <FooterCol title="Решения" links={[...SOLUTIONS.map((s) => ({ to: `/solutions/${s.slug}`, label: s.h1 ?? s.title })), { to: "/guides", label: "Статьи" }, { to: "/designers", label: "Дизайнерам" }, { to: "/business", label: "Коммерческие проекты" }]} />
        <div className="md:col-span-2 text-sm space-y-2 text-ink-foreground/75">
          <div className="eyebrow !text-ink-foreground/50 mb-4">Контакты</div>
          <a href={SITE.phoneHref} className="block hover:text-ink-foreground">{SITE.phoneDisplay}</a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" onClick={onWhatsappClick("footer_contacts")} className="block hover:text-ink-foreground">WhatsApp: {SITE.phoneDisplay}</a>
          <p>{SITE.address}</p>
          <p>БИН {SITE.legal.bin}</p>
          <Link to="/contacts" className="block underline underline-offset-4">Все контакты</Link>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-ink-foreground/50 md:flex-row md:justify-between">
          <span>© {new Date().getFullYear()} WALLERA{SITE.legal.company ? ` · ${SITE.legal.company}` : ""} · БИН {SITE.legal.bin}</span>
          <Link to="/privacy" className="hover:text-ink-foreground">Политика конфиденциальности</Link>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string; search?: Record<string, string> }[] }) {
  return (
    <div className="md:col-span-2">
      <div className="eyebrow !text-ink-foreground/50 mb-4">{title}</div>
      <ul className="space-y-2 text-sm text-ink-foreground/75">
        {links.map((l) => (
          <li key={l.label}>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            <Link to={l.to as any} search={l.search as any} className="hover:text-ink-foreground">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FloatingActions() {
  return (
    <>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onWhatsappClick("floating")}
        aria-label="Написать в WhatsApp"
        className="fixed bottom-20 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-ink-foreground shadow-soft transition-transform hover:scale-105 md:bottom-6 md:right-6"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
        <Button asChild size="lg" className="w-full"><Link to="/calculator">Рассчитать стоимость</Link></Button>
      </div>
    </>
  );
}
