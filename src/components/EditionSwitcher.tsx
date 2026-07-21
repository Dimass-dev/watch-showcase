import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Sparkles } from 'lucide-react';
import { WATCH_EDITIONS, type EditionId, type WatchEdition } from '../data/watchData';
import { scrollState } from '../state/scrollState';

gsap.registerPlugin(ScrollTrigger);

interface EditionSwitcherProps {
  activeEditionId: EditionId;
  edition: WatchEdition;
  onSelectEdition: (id: EditionId) => void;
  onRequestBoutique: () => void;
}

export default function EditionSwitcher({
  activeEditionId,
  edition,
  onSelectEdition,
  onRequestBoutique,
}: EditionSwitcherProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollState.editionsProgress = self.progress;
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="editions"
      ref={sectionRef}
      className="relative z-10 min-h-screen py-28 sm:py-36 px-5 sm:px-8 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left stage intentionally open for the 3D watch finish preview */}
        <div className="lg:col-span-6 min-h-[38vh] lg:min-h-[62vh] flex flex-col justify-end pointer-events-none">
          <div className="hidden lg:inline-flex items-center gap-3 self-start horology-glass px-4 py-2.5">
            <Sparkles className="w-3.5 h-3.5" style={{ color: edition.accentHex }} />
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-steel-muted">
              СВЕТ И МАТЕРИАЛ В РЕАЛЬНОМ ВРЕМЕНИ
            </span>
          </div>
        </div>

        {/* Right column: Framer Motion edition switcher & animated dossier */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <p
              className="font-mono text-[11px] tracking-[0.26em] uppercase transition-colors duration-500"
              style={{ color: edition.accentSoftHex }}
            >
              04 · ИСПОЛНЕНИЯ И ОТДЕЛКА
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-steel-bright font-normal">
              Три характера металла
            </h2>
          </div>

          {/* Interactive Edition Tabs with layoutId indicator */}
          <div
            className="grid grid-cols-3 gap-2 p-1.5 horology-glass"
            role="tablist"
            aria-label="Выбор исполнения часов"
          >
            {WATCH_EDITIONS.map((item) => {
              const isSelected = item.id === activeEditionId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectEdition(item.id)}
                  className="relative px-3 py-3 text-left transition-colors duration-300 focus:outline-none"
                >
                  {isSelected && (
                    <motion.div
                      layoutId="edition-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 border"
                      style={{
                        backgroundColor: item.badgeBg,
                        borderColor: `${item.accentHex}70`,
                      }}
                    />
                  )}

                  <div className="relative z-10 flex items-center gap-2.5">
                    <span
                      className="w-4 h-4 rounded-full shrink-0 border border-white/25"
                      style={{ background: item.swatchGradient }}
                    />
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] tracking-[0.12em] uppercase text-steel-bright truncate">
                        {item.shortLabel}
                      </span>
                      <span className="block font-mono text-[9px] tracking-[0.12em] text-steel-muted truncate">
                        {item.ref.replace('REF. ', '')}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated Edition Details */}
          <div className="horology-glass p-6 sm:p-8 overflow-hidden relative">
            <motion.div
              className="absolute top-0 left-0 right-0 h-[2px]"
              animate={{ backgroundColor: edition.accentHex }}
              transition={{ duration: 0.45 }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={edition.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <span
                      className="font-mono text-[10px] tracking-[0.24em] uppercase"
                      style={{ color: edition.accentSoftHex }}
                    >
                      {edition.ref} · {edition.editionRun}
                    </span>
                    <h3 className="mt-1 font-display text-3xl sm:text-4xl text-steel-bright font-normal">
                      {edition.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-mono tracking-[0.1em] text-steel-muted">
                      {edition.subtitle}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-steel-muted">
                      Ориентир бутика
                    </span>
                    <span className="tabular-nums-mono text-xl sm:text-2xl text-steel-bright">
                      {edition.price}
                    </span>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-steel/85 font-light">
                  {edition.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-steel/12">
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-steel-muted">
                      Материал корпуса
                    </span>
                    <span className="mt-1 block text-sm text-steel-bright">
                      {edition.caseMaterial}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-steel-muted">
                      Отделка поверхностей
                    </span>
                    <span className="mt-1 block text-sm text-steel-bright">{edition.finish}</span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-steel-muted">
                      Ремешок и застёжка
                    </span>
                    <span className="mt-1 block text-sm text-steel-bright">{edition.strap}</span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-steel-muted">
                      Снаряжённая масса
                    </span>
                    <span className="mt-1 block tabular-nums-mono text-sm text-steel-bright">
                      {edition.weight}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2 text-xs text-steel-muted">
                    <Check className="w-3.5 h-3.5" style={{ color: edition.accentHex }} />
                    <span>Индивидуальный номер гравируется на задней крышке</span>
                  </div>

                  <button
                    type="button"
                    onClick={onRequestBoutique}
                    className="px-5 py-2.5 font-mono text-[11px] tracking-[0.2em] uppercase text-obsidian font-medium transition-all duration-300 hover:brightness-110"
                    style={{ backgroundColor: edition.accentHex }}
                  >
                    Выбрать {edition.shortLabel}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
