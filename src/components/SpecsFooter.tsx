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
              05 · TECHNICAL DOSSIER
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl text-steel-bright font-normal">
              Calibre Specifications
            </h2>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-steel-muted">
            <ShieldCheck className="w-4 h-4" style={{ color: edition.accentHex }} />
            <span>
              Active configuration:{' '}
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

        {/* Private Viewing CTA Banner */}
        <div className="horology-glass p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2.5">
            <span
              className="font-mono text-[10px] tracking-[0.26em] uppercase"
              style={{ color: edition.accentHex }}
            >
              PRIVATE VIEWING · BOUTIQUE &amp; ATELIER
            </span>
            <h3 className="font-display text-3xl sm:text-4xl text-steel-bright font-normal">
              Request a Private Viewing — {edition.name}
            </h3>
            <p className="text-sm text-steel-muted leading-relaxed font-light">
              Experience Calibre 01 in person with a manufacture watchmaker, explore strap sizing,
              and reserve an edition number ({edition.editionRun}, {edition.price}).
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
                  <span>Request Confirmed</span>
                </>
              ) : (
                <>
                  <span>Book Boutique Viewing</span>
                  <ArrowUpRight className="w-4 h-4" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onScrollTop}
              className="px-5 py-3.5 font-mono text-xs tracking-[0.2em] uppercase text-steel border border-steel/20 hover:border-steel/45 transition-colors duration-300"
            >
              Back to Top
            </button>
          </div>
        </div>

        {/* Bottom Concept Demo Notice & CC BY 4.0 Attribution Bar */}
        <div className="pt-5 border-t border-steel/10 space-y-3 text-[11px] font-mono text-steel-muted">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-steel-bright tracking-[0.22em] uppercase">
                VÉRONIQUE HORLOGERIE
              </span>
              <span className="px-2 py-0.5 text-[10px] tracking-[0.18em] uppercase border border-champagne/40 text-champagne">
                Concept Demo
              </span>
              <span>© 2026 Interactive 3D Product Showcase</span>
            </div>

            <div className="leading-relaxed">
              3D Asset:{' '}
              <a
                href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ChronographWatch"
                target="_blank"
                rel="noopener noreferrer"
                className="text-steel underline decoration-steel/40 underline-offset-4 hover:text-champagne transition-colors"
              >
                ChronographWatch
              </a>{' '}
              by Khronos Group / DGG ·{' '}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-steel underline decoration-steel/40 underline-offset-4 hover:text-champagne transition-colors"
              >
                CC BY 4.0
              </a>
            </div>
          </div>

          <p className="text-[10px] leading-relaxed text-steel-muted/80 font-sans">
            Concept Demo Notice: VÉRONIQUE Cal. 01 is a fictional horology showcase built to
            demonstrate real-time WebGL product storytelling, exploded-view engineering, and live
            material configuration. Original glTF model adapted with texture resizing and Draco
            geometry compression under CC BY 4.0.
          </p>
        </div>
      </div>
    </footer>
  );
}
