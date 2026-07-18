import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Compass } from 'lucide-react';
import { type WatchEdition } from '../data/watchData';
import { scrollState } from '../state/scrollState';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  edition: WatchEdition;
  onExplore: () => void;
  onJumpEditions: () => void;
}

export default function HeroSection({ edition, onExplore, onJumpEditions }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content.querySelectorAll('[data-hero-reveal]'),
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.11,
          ease: 'power3.out',
          delay: 0.15,
        }
      );

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollState.heroProgress = self.progress;
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative z-10 min-h-screen flex items-center pt-20 pb-14"
    >
      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        <div ref={contentRef} className="lg:col-span-6 xl:col-span-5 space-y-7">
          <div data-hero-reveal className="inline-flex items-center gap-3">
            <span
              className="h-px w-10 transition-colors duration-500"
              style={{ backgroundColor: edition.accentHex }}
            />
            <span
              className="font-mono text-[11px] tracking-[0.26em] uppercase transition-colors duration-500"
              style={{ color: edition.accentSoftHex }}
            >
              МАНУФАКТУРА · {edition.ref}
            </span>
          </div>

          <div data-hero-reveal className="space-y-3">
            <h1 className="font-display text-5xl sm:text-6xl xl:text-[4.5rem] leading-[0.98] font-normal tracking-tight text-steel-bright">
              VÉRONIQUE
              <span
                className="block italic font-normal text-4xl sm:text-5xl xl:text-[3.4rem] mt-1 transition-colors duration-500"
                style={{ color: edition.accentSoftHex }}
              >
                Calibre 01 Chronographe
              </span>
            </h1>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-steel-muted font-light">
              Механический хронограф с колонным колесом, вертикальным сцеплением и ручной отделкой
              мостов. Инженерная скульптура из стали, сапфира и света.
            </p>
          </div>

          <div data-hero-reveal className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={onExplore}
              className="group relative inline-flex items-center gap-3 px-7 py-3.5 text-xs font-mono tracking-[0.22em] uppercase text-obsidian font-medium transition-all duration-300 hover:brightness-110"
              style={{ backgroundColor: edition.accentHex }}
            >
              <span>Исследовать</span>
              <span className="text-[10px] opacity-70">EXPLORE</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onJumpEditions}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-mono tracking-[0.2em] uppercase text-steel-bright border border-steel/20 hover:border-steel/45 bg-obsidian/45 backdrop-blur-sm transition-colors duration-300"
            >
              <Compass className="w-3.5 h-3.5 text-champagne" />
              <span>Исполнения</span>
            </button>
          </div>

          <div
            data-hero-reveal
            className="pt-6 border-t border-steel/12 grid grid-cols-3 gap-4 max-w-md"
          >
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-steel-muted">
                Частота
              </p>
              <p className="mt-1 tabular-nums-mono text-sm sm:text-base text-steel-bright">
                28 800 пк/ч
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-steel-muted">
                Запас хода
              </p>
              <p className="mt-1 tabular-nums-mono text-sm sm:text-base text-steel-bright">
                72 часа
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-steel-muted">
                Диаметр
              </p>
              <p className="mt-1 tabular-nums-mono text-sm sm:text-base text-steel-bright">
                41,0 мм
              </p>
            </div>
          </div>
        </div>

        {/* Right half intentionally open for the 3D chronograph studio stage */}
        <div className="lg:col-span-6 xl:col-span-7 min-h-[34vh] lg:min-h-[60vh] flex items-end justify-end pointer-events-none">
          <div className="hidden lg:flex items-center gap-3 px-4 py-2.5 horology-glass">
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-steel-muted">
              Прокрутите для макро-инспекции
            </span>
            <span className="w-6 h-px bg-champagne/60" />
            <span className="tabular-nums-mono text-[10px] text-champagne">01 / 05</span>
          </div>
        </div>
      </div>
    </section>
  );
}
