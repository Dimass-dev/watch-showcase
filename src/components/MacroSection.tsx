import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MACRO_CALLOUTS, type WatchEdition } from '../data/watchData';
import { scrollState } from '../state/scrollState';

gsap.registerPlugin(ScrollTrigger);

interface MacroSectionProps {
  edition: WatchEdition;
}

export default function MacroSection({ edition }: MacroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stepCounterRef = useRef<HTMLSpanElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pillRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      let lastActiveIdx = -1;

      // Initial state: first callout visible, others hidden
      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        gsap.set(card, {
          autoAlpha: idx === 0 ? 1 : 0,
          y: idx === 0 ? 0 : 28,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=240%',
          pin: true,
          scrub: 0.25,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            scrollState.macroProgress = p;

            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.03, p)})`;
            }

            const activeIdx = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
            if (activeIdx !== lastActiveIdx) {
              lastActiveIdx = activeIdx;
              if (stepCounterRef.current) {
                stepCounterRef.current.textContent = `0${activeIdx + 1} / 03`;
              }

              pillRefs.current.forEach((pill, i) => {
                if (!pill) return;
                pill.dataset.active = i === activeIdx ? 'true' : 'false';
              });
            }
          },
        },
      });

      // Stage 1 -> Stage 2 (Dial -> Bezel)
      if (cardRefs.current[0] && cardRefs.current[1]) {
        tl.to(cardRefs.current[0], { autoAlpha: 0, y: -24, duration: 0.16, ease: 'power2.in' }, 0.28)
          .fromTo(
            cardRefs.current[1],
            { autoAlpha: 0, y: 28 },
            { autoAlpha: 1, y: 0, duration: 0.18, ease: 'power2.out' },
            0.34
          );
      }

      // Stage 2 -> Stage 3 (Bezel -> Crown & Pushers)
      if (cardRefs.current[1] && cardRefs.current[2]) {
        tl.to(cardRefs.current[1], { autoAlpha: 0, y: -24, duration: 0.16, ease: 'power2.in' }, 0.62)
          .fromTo(
            cardRefs.current[2],
            { autoAlpha: 0, y: 28 },
            { autoAlpha: 1, y: 0, duration: 0.18, ease: 'power2.out' },
            0.68
          );
      }

      // Hold stage 3 to end of pinned distance
      tl.to({}, { duration: 0.16 }, 0.86);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="macro"
      ref={sectionRef}
      className="relative z-10 h-screen w-full overflow-hidden flex flex-col justify-between py-20 sm:py-24 px-5 sm:px-8"
    >
      {/* Top HUD */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <div>
          <p
            className="font-mono text-[11px] tracking-[0.26em] uppercase transition-colors duration-500"
            style={{ color: edition.accentSoftHex }}
          >
            02 · МАКРО-ИНСПЕКЦИЯ
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-4xl text-steel-bright font-normal">
            Геометрия корпуса и циферблата
          </h2>
        </div>

        <div className="hidden sm:flex items-center gap-4">
          <div className="flex items-center gap-2">
            {MACRO_CALLOUTS.map((item, idx) => (
              <div
                key={item.id}
                ref={(el) => {
                  pillRefs.current[idx] = el;
                }}
                data-active={idx === 0 ? 'true' : 'false'}
                className="px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] uppercase border border-steel/15 text-steel-muted data-[active=true]:border-champagne/70 data-[active=true]:text-steel-bright data-[active=true]:bg-champagne/10 transition-colors duration-300"
              >
                {item.index}
              </div>
            ))}
          </div>
          <span
            ref={stepCounterRef}
            className="tabular-nums-mono text-xs tracking-[0.2em] text-champagne"
          >
            01 / 03
          </span>
        </div>
      </div>

      {/* Subtle framing optical reticle around center 3D watch */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[390px] sm:h-[390px] rounded-full border border-steel/10"
        aria-hidden="true"
      >
        <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-px h-4 bg-champagne/50" />
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-px h-4 bg-champagne/50" />
        <span className="absolute top-1/2 -left-2 -translate-y-1/2 h-px w-4 bg-champagne/50" />
        <span className="absolute top-1/2 -right-2 -translate-y-1/2 h-px w-4 bg-champagne/50" />
      </div>

      {/* Synchronized Callout Cards */}
      <div className="relative flex-1 max-w-7xl mx-auto w-full pointer-events-none">
        {MACRO_CALLOUTS.map((callout, idx) => (
          <div
            key={callout.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className={`absolute bottom-4 left-0 right-0 sm:left-auto sm:right-auto sm:max-w-sm lg:max-w-md horology-glass p-5 sm:p-6 pointer-events-auto will-change-transform ${callout.positionClass}`}
          >
            <div className="flex items-center justify-between gap-4">
              <span
                className="font-mono text-[10px] tracking-[0.24em] uppercase"
                style={{ color: edition.accentSoftHex }}
              >
                УЗЕЛ {callout.index}
              </span>
              <span className="tabular-nums-mono text-[10px] tracking-[0.16em] text-steel-muted">
                {callout.metric}
              </span>
            </div>

            <div className="my-3 h-px w-full hairline-rule" />

            <h3 className="font-display text-2xl sm:text-3xl text-steel-bright font-normal">
              {callout.title}
            </h3>
            <p className="mt-1 font-mono text-[11px] tracking-[0.14em] uppercase text-steel-muted">
              {callout.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-steel/85 font-light">
              {callout.description}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom scrub ruler */}
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase text-steel-muted mb-2">
          <span>ЦИФЕРБЛАТ</span>
          <span>ТАХИМЕТР</span>
          <span>ПУШЕРЫ</span>
        </div>
        <div className="h-px w-full bg-steel/15 overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left will-change-transform transition-colors duration-500"
            style={{
              transform: 'scaleX(0.03)',
              backgroundColor: edition.accentHex,
            }}
          />
        </div>
      </div>
    </section>
  );
}
