import React from "react";
import { FaArrowLeft, FaArrowUpRightFromSquare } from "react-icons/fa6";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Showcase from "../components/Showcase";
import ScreenCarousel from "../components/ScreenCarousel";
import { ritza } from "../data/ritza";
import { delay, useReveal } from "../hooks/useReveal";

const SectionTitle: React.FC<{ title: string; intro?: string; dark?: boolean }> = ({ title, intro, dark }) => (
  <div data-reveal className="max-w-2xl">
    <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
    {intro && <p className={["mt-3 leading-relaxed", dark ? "text-white/65" : "text-graphite"].join(" ")}>{intro}</p>}
  </div>
);

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-2.5">
    {items.map((item) => (
      <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink/85">
        <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-signal" />
        {item}
      </li>
    ))}
  </ul>
);

/** Seta vertical entre camadas do diagrama. */
const Connector: React.FC<{ label?: string }> = ({ label }) => (
  <div className="flex flex-col items-center py-1" aria-hidden="true">
    <span className="h-5 w-px bg-white/25" />
    {label && <span className="my-1 text-xs text-white/60">{label}</span>}
    <span className="h-5 w-px bg-white/25" />
    <span className="-mt-1 h-2 w-2 rotate-45 border-r border-b border-white/40" />
  </div>
);

const Architecture: React.FC = () => {
  const a = ritza.architecture;
  return (
    <figure data-reveal className="mt-10">
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {a.clients.map((c) => (
          <li key={c.name} className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
            <p className="font-display font-semibold">{c.name}</p>
            <p className="mt-1 text-sm text-white/60">{c.tech}</p>
          </li>
        ))}
      </ul>

      <Connector label="HTTPS e WebSocket" />

      <div className="rounded-xl border border-signal/70 bg-ink-soft p-5 text-center">
        <p className="font-display text-lg font-semibold">{a.api.name}</p>
        <p className="mt-1 text-sm text-white/60">{a.api.tech}</p>
        <ul className="mt-4 flex flex-wrap justify-center gap-2">
          {a.api.pieces.map((p) => (
            <li key={p} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80">
              {p}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-1 gap-x-3 md:grid-cols-3">
        <div>
          <Connector label="Prisma" />
          <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4 text-center">
            <p className="font-display font-semibold">{a.data.name}</p>
            <p className="mt-1 text-sm text-white/60">{a.data.tech}</p>
          </div>
        </div>
        <div className="md:col-span-2">
          <Connector label="Serviços externos" />
          <ul className="flex flex-wrap justify-center gap-2 rounded-xl border border-dashed border-white/20 p-4">
            {a.services.map((s) => (
              <li key={s} className="rounded-full bg-white/[0.07] px-3 py-1.5 text-sm text-white/85">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="sr-only">
        App, web, painel admin e site falam com a API Ritza por HTTPS e WebSocket. A API guarda os dados no
        PostgreSQL via Prisma e conversa com {a.services.join(", ")}.
      </figcaption>
    </figure>
  );
};

const RitzaPage: React.FC = () => {
  useReveal();

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Pular para o conteúdo
      </a>
      <Header home={false} />

      <main id="conteudo">
        {/* Abertura */}
        <section className="pt-28 pb-16 sm:pt-32 sm:pb-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <a
              href="/#projetos"
              className="enter inline-flex items-center gap-2 text-sm font-medium text-graphite transition-colors hover:text-ink"
              style={delay(0)}
            >
              <FaArrowLeft className="h-3 w-3" aria-hidden="true" />
              Voltar ao portfólio
            </a>

            <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-12">
              <div className="enter md:col-span-7" style={delay(100)}>
                <div className="flex items-center gap-4">
                  <img src={ritza.icon} alt="" width={56} height={56} className="h-14 w-14 rounded-xl" />
                  <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{ritza.name}</h1>
                </div>
                <p className="mt-6 font-display text-xl font-semibold tracking-tight sm:text-2xl">{ritza.tagline}</p>
                <p className="mt-3 max-w-xl leading-relaxed text-graphite">{ritza.summary}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {ritza.links.map((l, i) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className={[
                        "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
                        i === 0
                          ? "bg-signal-strong text-white hover:bg-signal-ink"
                          : "border border-ink/20 bg-surface text-ink hover:border-ink",
                      ].join(" ")}
                    >
                      {l.label}
                      <FaArrowUpRightFromSquare className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <dl className="enter border-t border-line md:col-span-5" style={delay(200)}>
                {ritza.facts.map((f) => (
                  <div key={f.label} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-line py-3 text-sm">
                    <dt className="text-graphite">{f.label}</dt>
                    <dd className="font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="enter mx-auto mt-12 max-w-4xl" style={delay(300)}>
              <Showcase desktop={ritza.hero.desktop} mobile={ritza.hero.mobile} host="web.ritza.com.br" eager />
            </div>
          </div>
        </section>

        {/* Contexto e funcionalidades */}
        <section className="border-t border-line py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle title="Sobre o projeto" />
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
              {ritza.story.map((s, i) => (
                <div key={s.title} data-reveal style={delay(i * 80)}>
                  <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-graphite">{s.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-16">
              <SectionTitle title="O que ele faz" />
              <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-3">
                {ritza.features.map((f, i) => (
                  <div key={f.title} data-reveal style={delay(i * 80)} className="border-t border-line pt-5">
                    <h3 className="mb-4 font-display text-lg font-semibold">{f.title}</h3>
                    <Bullets items={f.items} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Telas */}
        <section id="telas" className="border-t border-line py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle title="Telas" />
            <div data-reveal className="mt-8">
              <ScreenCarousel groups={ritza.screens} />
            </div>
          </div>
        </section>

        {/* Arquitetura */}
        <section data-dark className="bg-ink py-16 text-white sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle
              dark
              title="Arquitetura"
              intro="As aplicações compartilham uma única API, que concentra as regras de negócio e o acesso ao banco."
            />
            <Architecture />
          </div>
        </section>

        {/* Especificações */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle title="Especificações técnicas" />

            <dl data-reveal className="mt-8 grid grid-cols-2 gap-y-6 border-y border-line py-6 md:grid-cols-4">
              {ritza.numbers.map((n) => (
                <div key={n.label} className="flex flex-col-reverse justify-end pr-4">
                  <dt className="mt-1 text-sm text-graphite">{n.label}</dt>
                  <dd className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{n.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {ritza.parts.map((part) => (
                <article key={part.name} data-reveal className="rounded-2xl bg-surface p-6 ring-1 ring-line sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="font-display text-lg font-semibold">{part.name}</h3>
                    <p className="text-sm text-graphite">{part.size}</p>
                  </div>
                  <ul className="mt-4 mb-5 flex flex-wrap gap-1.5" aria-label={`Tecnologias: ${part.name}`}>
                    {part.stack.map((t) => (
                      <li key={t} className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink/75">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <Bullets items={part.points} />
                </article>
              ))}
            </div>

            <dl data-reveal className="mt-10 border-t border-line">
              {ritza.specs.map((s) => (
                <div key={s.label} className="grid grid-cols-1 gap-1 border-b border-line py-3.5 text-[0.9375rem] sm:grid-cols-12 sm:gap-6">
                  <dt className="font-medium sm:col-span-3">{s.label}</dt>
                  <dd className="leading-relaxed text-graphite sm:col-span-9">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Decisões */}
        <section className="border-t border-line py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle title="Decisões técnicas" intro="Quatro problemas do projeto e como resolvi cada um." />
            <div className="mt-8 grid grid-cols-1 gap-x-12 md:grid-cols-2">
              {ritza.decisions.map((d, i) => (
                <article key={d.title} data-reveal style={delay((i % 2) * 80)} className="border-t border-line py-6">
                  <h3 className="font-display text-lg font-semibold tracking-tight">{d.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-graphite">{d.problem}</p>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink/85">{d.solution}</p>
                </article>
              ))}
            </div>

            <div data-reveal className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
              <p className="font-display text-lg font-semibold tracking-tight">Quer saber mais sobre o projeto?</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#contato"
                  className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink-soft"
                >
                  Falar comigo
                </a>
                <a
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                >
                  <FaArrowLeft className="h-3 w-3" aria-hidden="true" />
                  Voltar ao portfólio
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer home={false} />
    </>
  );
};

export default RitzaPage;
