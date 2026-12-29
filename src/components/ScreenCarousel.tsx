import React, { useRef, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import type { Screen, ScreenGroup } from "../data/ritza";

const PhoneSlide: React.FC<{ screen: Screen }> = ({ screen }) => (
  <div className="flex flex-col items-center gap-8 md:flex-row md:justify-center md:gap-16">
    <div className="w-48 shrink-0 overflow-hidden rounded-[1.5rem] border-4 border-ink bg-ink shadow-xl shadow-ink/15 md:w-56">
      <img
        src={screen.src}
        alt={screen.alt}
        width={screen.width}
        height={screen.height}
        loading="lazy"
        className="w-full rounded-[1.25rem]"
      />
    </div>
    <div className="max-w-sm text-center md:text-left">
      <h3 className="font-display text-xl font-semibold tracking-tight">{screen.title}</h3>
      <p className="mt-2 leading-relaxed text-graphite">{screen.text}</p>
    </div>
  </div>
);

const BrowserSlide: React.FC<{ screen: Screen; host?: string }> = ({ screen, host }) => (
  <div className="mx-auto max-w-3xl">
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-lg shadow-ink/[0.06]">
      <p className="border-b border-line py-2 text-center text-xs text-graphite">{host}</p>
      <img
        src={screen.src}
        alt={screen.alt}
        width={screen.width}
        height={screen.height}
        loading="lazy"
        className="w-full"
      />
    </div>
    <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">{screen.title}</h3>
    <p className="mt-2 max-w-xl leading-relaxed text-graphite">{screen.text}</p>
  </div>
);

/** Uma tela por vez. A rolagem é nativa (arrastar no celular); os botões só a movem. */
const Slides: React.FC<{ group: ScreenGroup }> = ({ group }) => {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const last = group.screens.length - 1;

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
  };

  const arrow =
    "inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 bg-surface text-ink transition-colors hover:border-ink disabled:pointer-events-none disabled:opacity-35";

  return (
    <div role="group" aria-roledescription="carrossel" aria-label={`Telas: ${group.label}`}>
      <div
        ref={track}
        tabIndex={0}
        aria-label="Telas, role para o lado"
        role="region"
        onScroll={(e) => {
          const el = e.currentTarget;
          setIndex(Math.round(el.scrollLeft / el.clientWidth));
        }}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {group.screens.map((s) => (
          <div key={s.src} className="w-full shrink-0 snap-start snap-always px-1 pb-8">
            {group.kind === "phone" ? <PhoneSlide screen={s} /> : <BrowserSlide screen={s} host={group.host} />}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-5">
        <button type="button" className={arrow} onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Tela anterior">
          <FaArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <p className="min-w-12 text-center text-sm text-graphite tabular-nums" aria-live="polite">
          <span className="sr-only">{group.screens[index]?.title}, </span>
          {index + 1} de {last + 1}
        </p>
        <button type="button" className={arrow} onClick={() => goTo(index + 1)} disabled={index === last} aria-label="Próxima tela">
          <FaArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

/** Telas separadas por aplicação (abas), cada uma com o próprio carrossel. */
const ScreenCarousel: React.FC<{ groups: ScreenGroup[] }> = ({ groups }) => {
  const [active, setActive] = useState(groups[0].id);
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  const group = groups.find((g) => g.id === active) ?? groups[0];

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const i = groups.findIndex((g) => g.id === active);
    const next = groups[(i + step + groups.length) % groups.length];
    setActive(next.id);
    tabs.current[next.id]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Aplicação" onKeyDown={onKeyDown} className="inline-flex rounded-full bg-line/70 p-1">
        {groups.map((g) => {
          const selected = g.id === active;
          return (
            <button
              key={g.id}
              ref={(el) => {
                tabs.current[g.id] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${g.id}`}
              aria-selected={selected}
              aria-controls={`telas-${g.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(g.id)}
              className={[
                "rounded-full px-6 py-2 text-sm font-semibold transition-colors",
                selected ? "bg-surface text-ink shadow-sm" : "text-graphite hover:text-ink",
              ].join(" ")}
            >
              {g.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`telas-${group.id}`} aria-labelledby={`tab-${group.id}`} className="mt-8">
        <Slides key={group.id} group={group} />
      </div>
    </div>
  );
};

export default ScreenCarousel;
