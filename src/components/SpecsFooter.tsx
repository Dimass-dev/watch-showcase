import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { TECHNICAL_SPECS, type WatchEdition } from '../data/watchData';
import { scrollState } from '../state/scrollState';

gsap.registerPlugin(ScrollTrigger);

interface SpecsFooterProps {
  edition: WatchEdition;
  onScrollTop: () => void;
}

export default function SpecsFooter({ edition, onScrollTop }: SpecsFooterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [requestedRef, setRequestedRef] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          scrollState.specsProgress = self.progress;
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const isConfirmed = requestedRef === edition.ref;

  return (
    <footer id="specs" ref={sectionRef} className="relative z-10 pt-24 pb-16 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-steel/12 pb-8">
          <div>
            <p
              className="font-mono text-[11px] tracking-[0.26em] uppercase transition-colors duration-500"
              style={{ color: edition.accentSoftHex }}
            >
              05 · ТЕХНИЧЕСКОЕ ДОСЬЕ
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl text-steel-bright font-normal">
              Спецификация калибра
            </h2>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-steel-muted">
            <ShieldCheck className="w-4 h-4" style={{ color: edition.accentHex }} />
            <span>
              Активная конфигурация:{' '}
              <strong className="text-steel-bright font-normal">
                {edition.name} ({edition.ref})
              </strong>
            </span>
          </div>
        </div>

        {/* Compact Technical Specifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-steel/12 bg-obsidian/80 backdrop-blur-sm">
          {TECHNICAL_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="border-r border-b border-steel/12 p-5 sm:p-6 hover:bg-obsidian-800/75 transition-colors duration-300"
            >
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-steel-muted">
                {spec.category}
              </span>
              <p className="mt-2 font-mono text-[11px] tracking-[0.12em] uppercase text-steel/70">
                {spec.label}
              </p>
              <p
                className="mt-1.5 tabular-nums-mono text-lg sm:text-xl font-normal transition-colors duration-500"
                style={{ color: edition.accentSoftHex }}
              >
                {spec.value}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-steel-muted font-light">
                {spec.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Private Presentation CTA Banner */}
        <div className="horology-glass p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2.5">
            <span
              className="font-mono text-[10px] tracking-[0.26em] uppercase"
              style={{ color: edition.accentHex }}
            >
              ЧАСТНАЯ ПРЕЗЕНТАЦИЯ · БУТИК И МАСТЕРСКАЯ
            </span>
            <h3 className="font-display text-3xl sm:text-4xl text-steel-bright font-normal">
              Запросить индивидуальный просмотр {edition.name}
            </h3>
            <p className="text-sm text-steel-muted leading-relaxed font-light">
              Персональная демонстрация калибра Cal. 01 с часовщиком мануфактуры, подбор посадки и
              резервирование серийного номера ({edition.editionRun}, {edition.price}).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setRequestedRef(edition.ref)}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 font-mono text-xs tracking-[0.2em] uppercase text-obsidian font-medium transition-all duration-300 hover:brightness-110"
              style={{ backgroundColor: edition.accentHex }}
            >
              {isConfirmed ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Заявка оформлена</span>
                </>
              ) : (
                <>
                  <span>Записаться в бутик</span>
                  <ArrowUpRight className="w-4 h-4" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onScrollTop}
              className="px-5 py-3.5 font-mono text-xs tracking-[0.2em] uppercase text-steel border border-steel/20 hover:border-steel/45 transition-colors duration-300"
            >
              Наверх
            </button>
          </div>
        </div>

        {/* Bottom Legal & Attribution Bar */}
        <div className="pt-4 border-t border-steel/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono text-steel-muted">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="text-steel-bright tracking-[0.22em] uppercase">
              VÉRONIQUE HORLOGERIE
            </span>
            <span>© 2026 Мануфактурный шоукейс Cal. 01</span>
          </div>
          <div>
            3D-модель: Khronos Group{' '}
            <span className="text-steel">ChronographWatch.glb</span> (glTF Sample Assets)
          </div>
        </div>
      </div>
    </footer>
  );
}
