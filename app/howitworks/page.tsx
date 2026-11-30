"use client";

import { useEffect, useState } from "react";
import {
  FREELANCER_TERMS_URL,
  LANGUAGES,
  SECTION_IDS,
  SECTIONS,
  UI_TEXT,
  type Block,
  type Lang,
} from "../howitworks/content";

type SectionContent = (typeof SECTIONS)[Lang][number];

type PageDetails = {
  eyebrow: string;
  noteTitle: string;
  note: string;
  closing: string;
  brandLine: string;
};

const PAGE_DETAILS: Record<Lang, PageDetails> = {
  en: {
    eyebrow: "A clear guide before we begin",
    noteTitle: "A note about platform terms",
    note: "For projects ordered through Freelancer, its User Agreement, policies and accepted project terms apply. They take priority if anything on this page conflicts with them.",
    closing: "This guide is intended to make the working process easy to understand. It does not replace the Freelancer.com User Agreement or provide legal advice.",
    brandLine: "Web development · Service guide",
  },
  es: {
    eyebrow: "Una guía clara antes de empezar",
    noteTitle: "Una nota sobre las condiciones de la plataforma",
    note: "Los proyectos contratados en Freelancer se rigen por su Acuerdo de usuario, sus políticas y las condiciones aceptadas del proyecto. Estas prevalecen si algo de esta página entra en conflicto.",
    closing: "Esta guía explica el proceso de trabajo de forma sencilla. No sustituye el Acuerdo de usuario de Freelancer.com ni constituye asesoramiento legal.",
    brandLine: "Desarrollo web · Guía de servicios",
  },
  ro: {
    eyebrow: "Un ghid clar înainte să începem",
    noteTitle: "Notă despre termenii platformei",
    note: "Proiectele comandate prin Freelancer sunt reglementate de Acordul de utilizare, politicile și termenii acceptați ai proiectului. Acestea au prioritate dacă intră în conflict cu această pagină.",
    closing: "Acest ghid explică simplu modul de lucru. Nu înlocuiește Acordul de utilizare Freelancer.com și nu reprezintă consultanță juridică.",
    brandLine: "Dezvoltare web · Ghidul serviciilor",
  },
  it: {
    eyebrow: "Una guida chiara prima di iniziare",
    noteTitle: "Nota sui termini della piattaforma",
    note: "I progetti ordinati tramite Freelancer sono regolati dall’Accordo con l’utente, dalle policy e dai termini accettati del progetto. In caso di conflitto, questi prevalgono su questa pagina.",
    closing: "Questa guida spiega il processo di lavoro in modo semplice. Non sostituisce l’Accordo con l’utente di Freelancer.com e non è una consulenza legale.",
    brandLine: "Sviluppo web · Guida ai servizi",
  },
  de: {
    eyebrow: "Ein klarer Leitfaden vor dem Start",
    noteTitle: "Hinweis zu den Plattformbedingungen",
    note: "Für über Freelancer beauftragte Projekte gelten die Nutzervereinbarung, Richtlinien und angenommenen Projektbedingungen. Bei Widersprüchen haben diese Vorrang vor dieser Seite.",
    closing: "Dieser Leitfaden erklärt den Ablauf verständlich. Er ersetzt weder die Freelancer.com-Nutzervereinbarung noch eine Rechtsberatung.",
    brandLine: "Webentwicklung · Serviceleitfaden",
  },
};

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SectionBlock({ block }: { block: Block }) {
  if (typeof block === "string") {
    return <p className="mt-4 text-[16px] leading-8 text-paper-dim sm:text-[17px]">{block}</p>;
  }

  if ("list" in block) {
    return (
      <ul className="mt-5 space-y-3.5 pl-1">
        {block.list.map((item, index) => (
          <li key={`${index}-${item}`} className="flex gap-3.5 text-[16px] leading-7 text-paper-dim sm:text-[17px] sm:leading-8">
            <span aria-hidden="true" className="mt-[11px] h-2 w-2 shrink-0 rounded-full bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ol className="mt-5 space-y-4">
      {block.steps.map((item, index) => (
        <li key={`${index}-${item}`} className="flex gap-4 text-[16px] leading-7 text-paper-dim sm:text-[17px] sm:leading-8">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-ink text-xs font-semibold tabular-nums text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="pt-0.5">{item}</span>
        </li>
      ))}
    </ol>
  );
}

function TopicLink({
  id,
  index,
  title,
  active,
}: {
  id: string;
  index: number;
  title: string;
  active: boolean;
}) {
  return (
    <a
      href={`#${id}`}
      aria-current={active ? "location" : undefined}
      className={`group flex items-start gap-3 rounded-xl px-3 py-2.5 text-sm leading-5 transition-colors ${
        active
          ? "bg-ink text-paper"
          : "text-paper-dim hover:bg-ink/70 hover:text-paper"
      }`}
    >
      <span className={`pt-0.5 font-mono text-[10px] tabular-nums ${active ? "text-accent" : "text-paper-dim/70"}`}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <span>{title}</span>
    </a>
  );
}

export default function HowItWorksPage() {
  const [language, setLanguage] = useState<Lang>("en");
  const [activeId, setActiveId] = useState<string>(SECTION_IDS[0]);
  const sections = SECTIONS[language] as SectionContent[];
  const ui = UI_TEXT[language];
  const details = PAGE_DETAILS[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const targets = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (element): element is HTMLElement => element !== null,
    );

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -68% 0px", threshold: 0 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [language]);

  return (
    <main className="min-h-screen bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <header className="flex min-h-[76px] items-center justify-end border-b border-line">
          {/*<a href="/" className="group inline-flex flex-col leading-none no-underline">
          </a>*/}

          <label className="flex items-center gap-2.5 rounded-full border border-line-light bg-ink-soft px-3.5 py-2.5 text-sm text-paper">
            <span className="hidden text-paper-dim sm:inline">{ui.language}</span>
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value as Lang)}
              aria-label={ui.language}
              className="cursor-pointer appearance-none border-0 bg-transparent pr-5 font-medium outline-none focus-visible:ring-2 focus-visible:ring-accent"
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23647653' d='m2 4 4 4 4-4z'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right center" }}
            >
              {LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>{item.label}</option>
              ))}
            </select>
          </label>
        </header>

        <section className="grid gap-8 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end lg:gap-16 lg:py-24">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.17em] text-accent">{details.eyebrow}</p>
            <h1 className="mt-5 max-w-4xl font-sans text-[clamp(2.8rem,6.3vw,5.7rem)] font-semibold leading-[0.98] tracking-[-0.065em] text-paper">
              {ui.pageTitle}
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-paper-dim sm:text-xl sm:leading-9">{ui.intro}</p>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.08em] text-paper-dim">{ui.lastUpdated}</p>
          </div>

          <aside className="rounded-2xl border border-line bg-ink-soft p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4"><path d="M10 9v5m0-8h.01M10 2.8a7.2 7.2 0 1 0 0 14.4 7.2 7.2 0 0 0 0-14.4Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </span>
              <div>
                <p className="text-sm font-semibold text-paper">{details.noteTitle}</p>
                <p className="mt-2 text-sm leading-6 text-paper-dim">{details.note}</p>
                <a href={FREELANCER_TERMS_URL} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:text-accent-soft">
                  {ui.freelancerLink}<ArrowIcon diagonal />
                </a>
              </div>
            </div>
          </aside>
        </section>

        <div className="grid gap-8 pb-20 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[290px_minmax(0,1fr)] xl:gap-16">
          <aside className="h-fit lg:sticky lg:top-6">
            <div className="rounded-2xl border border-line bg-ink-soft p-4 shadow-[0_12px_35px_rgba(32,51,31,0.04)] sm:p-5">
              <div className="flex items-center justify-between px-2 pb-3">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.13em] text-paper-dim">{ui.topics}</h2>
                <span className="font-mono text-[10px] text-paper-dim">{String(sections.length).padStart(2, "0")}</span>
              </div>
              <nav
                aria-label={ui.topics}
                className="grid max-h-64 grid-cols-1 gap-1 overflow-y-auto sm:grid-cols-2 lg:max-h-[calc(100vh-150px)] lg:grid-cols-1"
              >
                {sections.map((section, index) => (
                  <TopicLink
                    key={SECTION_IDS[index]}
                    id={SECTION_IDS[index]}
                    index={index}
                    title={section.title}
                    active={activeId === SECTION_IDS[index]}
                  />
                ))}
              </nav>
              <a href="/services" className="mt-4 flex items-center gap-2 border-t border-line px-3 pt-4 text-sm font-medium text-accent transition hover:text-accent-soft">
                <span className="rotate-180"><ArrowIcon /></span>{ui.backToServices}
              </a>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="mb-5 flex items-center justify-between border-b border-line pb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-paper-dim">{ui.topics}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent">{language.toUpperCase()}</span>
            </div>

            <div className="space-y-4">
              {sections.map((section, index) => (
                <section
                  key={SECTION_IDS[index]}
                  id={SECTION_IDS[index]}
                >

                  <section
                    key={SECTION_IDS[index]}
                    id={SECTION_IDS[index]}
                    className="group relative overflow-hidden rounded-2xl border border-line/80 bg-ink-soft p-6 transition-all duration-300 hover:border-accent/40 sm:p-8 lg:p-9"
                  >
                    {/* Section heading */}
                    <div className="flex items-center gap-3.5 sm:gap-4">
                      <span
                        aria-hidden="true"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 font-mono text-s font-semibold tabular-nums text-accent transition-colors duration-300 group-hover:bg-accent/15"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <h2 className="font-sans text-xl font-semibold leading-snug tracking-[-0.035em] text-paper sm:text-2xl lg:text-[26px]">
                        {section.title}
                      </h2>
                    </div>

                    {/* Divider */}
                    <div className="mt-6 h-px w-full bg-line">
                      <div className="h-px w-12 bg-accent/70 transition-all duration-300 group-hover:w-40" />
                    </div>

                    {/* Section content */}
                    <div className="mt-5">
                      {section.blocks.map((block, blockIndex) => (
                        <SectionBlock
                          key={`${SECTION_IDS[index]}-${blockIndex}`}
                          block={block}
                        />
                      ))}
                    </div>
                  </section>
                </section>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-line bg-paper px-6 py-6 text-ink-soft sm:px-8">
              <p className="max-w-3xl text-sm leading-7 text-ink">{details.closing}</p>
              <a href={FREELANCER_TERMS_URL} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
                {ui.freelancerLink}<ArrowIcon diagonal />
              </a>
            </div>
          </div>
        </div>

        <footer className="flex flex-col gap-3 border-t border-line py-7 text-xs leading-6 text-paper-dim sm:flex-row sm:items-center sm:justify-between">
          <span>Gabriel Joian · {details.brandLine.split(" · ")[0]}</span>
          <a href={FREELANCER_TERMS_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-accent hover:text-accent-soft">{ui.freelancerLink}<ArrowIcon diagonal /></a>
        </footer>
      </div>
    </main>
  );
}
