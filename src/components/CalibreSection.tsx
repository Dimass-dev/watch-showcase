import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CALIBRE_LAYERS, type WatchEdition } from '../data/watchData';
import { scrollState } from '../state/scrollState';

gsap.registerPlugin(ScrollTrigger);

interface CalibreSectionProps {
  edition: WatchEdition;
}

export default function CalibreSection({ edition }: CalibreSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const explodeGaugeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      let lastGaugeText = '';
      let lastActiveLayer = -1;

      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          scrollState.calibreProgress = p;

          // Mirror the trapezoid curve for live separation readout in mm
          const rampUp = Math.max(0, Math.min(1, (p - 0.08) / 0.26));
          const rampDown = 1 - Math.max(0, Math.min(1, (p - 0.76) / 0.22));
          const explodeFactor = rampUp * rampDown;
          const gaugeText = `+${(explodeFactor * 14.2).toFixed(1)} ММ`;
          if (explodeGaugeRef.current && gaugeText !== lastGaugeText) {
            lastGaugeText = gaugeText;
            explodeGaugeRef.current.textContent = gaugeText;
          }

          const activeLayer = Math.min(
            CALIBRE_LAYERS.length - 1,
            Math.max(0, Math.floor(p * CALIBRE_LAYERS.length))
          );
          if (activeLayer !== lastActiveLayer) {
            lastActiveLayer = activeLayer;
            layerRefs.current.forEach((el, idx) => {
              if (!el) return;
              el.dataset.active = idx === activeLayer ? 'true' : 'false';
            });
          }
        },
      });

      layerRefs.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { x: -24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="calibre"
      ref={sectionRef}
      className="relative z-10 min-h-[165vh] py-28 sm:py-36 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left column: layered mechanical breakdown */}
        <div className="lg:col-span-6 xl:col-span-5 space-y-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <span
                className="font-mono text-[11px] tracking-[0.26em] uppercase transition-colors duration-500"
                style={{ color: edition.accentSoftHex }}
              >
                03 · КАЛИБР И АРХИТЕКТУРА
              </span>
              <span className="tabular-nums-mono text-[11px] text-steel-muted">
                РАЗНЕСЕНИЕ:{' '}
                <span ref={explodeGaugeRef} className="text-champagne">
                  +0.0 ММ
                </span>
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl text-steel-bright font-normal leading-[1.06]">
              Послойная анатомия
              <span className="block italic text-steel/80">калибра Cal. 01</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-steel-muted font-light">
              По мере прокрутки узлы корпуса и механизма разводятся вдоль оптической оси, раскрывая
              сэндвич-конструкцию из корундового сапфира, цельнофрезерованного безеля, колонного
              колеса и герметичной задней крышки.
            </p>
          </div>

          <div className="space-y-4">
            {CALIBRE_LAYERS.map((layer, idx) => (
              <div
                key={layer.id}
                ref={(el) => {
                  layerRefs.current[idx] = el;
                }}
                data-active={idx === 0 ? 'true' : 'false'}
                className="horology-glass p-5 transition-colors duration-300 border-l-2 border-l-steel/15 data-[active=true]:border-l-champagne data-[active=true]:bg-obsidian-800/80"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="tabular-nums-mono text-[10px] tracking-[0.2em] uppercase text-champagne">
                    {layer.code}
                  </span>
                  <span className="tabular-nums-mono text-[11px] text-steel-muted">
                    {layer.thickness}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl text-steel-bright font-normal">
                  {layer.name}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-steel-muted">{layer.material}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-steel/80 font-light">
                  {layer.description}
                </p>
              </div>
            ))}
          </div>

          {/* Compact horology telemetry strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {[
              { k: '312', v: 'деталей' },
              { k: '39', v: 'рубинов' },
              { k: '4 Гц', v: 'баланс' },
              { k: '1/8 с', v: 'шаг стрелки' },
            ].map((stat) => (
              <div
                key={stat.v}
                className="border border-steel/12 bg-obsidian/84 px-3.5 py-3 text-center"
              >
                <p className="tabular-nums-mono text-base text-steel-bright">{stat.k}</p>
                <p className="mt-0.5 font-mono text-[10px] tracking-[0.16em] uppercase text-steel-muted">
                  {stat.v}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right column reserved for the exploded 3D chronograph */}
        <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 sticky top-28 h-[72vh] items-end justify-end pointer-events-none">
          <div className="horology-glass px-4 py-3 max-w-xs text-right">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-champagne">
              АКСОНОМЕТРИЯ · +Z / −Z
            </p>
            <p className="mt-1 text-xs text-steel-muted leading-relaxed">
              Сапфир · Тахиметрический рант · Стрелки · Циферблат · Мосты · Задняя крышка
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
