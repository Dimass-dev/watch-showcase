import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Scene3D from './components/Scene3D';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MacroSection from './components/MacroSection';
import CalibreSection from './components/CalibreSection';
import EditionSwitcher from './components/EditionSwitcher';
import SpecsFooter from './components/SpecsFooter';
import { WATCH_EDITIONS, type EditionId } from './data/watchData';
import { scrollState } from './state/scrollState';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function App() {
  const [activeEditionId, setActiveEditionId] = useState<EditionId>('noir-gold');
  const [sceneReady, setSceneReady] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const scrollBarRef = useRef<HTMLDivElement>(null);

  const activeEdition = useMemo(
    () => WATCH_EDITIONS.find((ed) => ed.id === activeEditionId) ?? WATCH_EDITIONS[0],
    [activeEditionId]
  );

  // Sync CSS theme accent variables with active edition
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent-primary', activeEdition.accentHex);
    root.style.setProperty('--accent-soft', activeEdition.accentSoftHex);
  }, [activeEdition]);

  // Lenis smooth scroll synced with GSAP ticker and ScrollTrigger.update()
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.18,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (instance: Lenis) => {
      ScrollTrigger.update();
      const progress = instance.progress ?? 0;
      scrollState.totalProgress = progress;
      if (scrollBarRef.current) {
        scrollBarRef.current.style.transform = `scaleX(${progress})`;
      }
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger measurements once layout settles
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      window.clearTimeout(refreshId);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Subtle pointer parallax written directly into mutable scrollState (zero re-renders)
  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      scrollState.pointerX = nx;
      scrollState.pointerY = ny;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Safety timeout so preloader never blocks even if WebGL is disabled
  useEffect(() => {
    const fallbackTimer = window.setTimeout(() => setSceneReady(true), 2400);
    return () => window.clearTimeout(fallbackTimer);
  }, []);

  const handleModelReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.25 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-obsidian text-steel selection:bg-champagne/30 selection:text-steel-bright">
      {/* Persistent full-viewport R3F 3D chronograph studio */}
      <Scene3D activeEdition={activeEditionId} onModelReady={handleModelReady} />

      {/* Hairline global scroll progress indicator */}
      <div className="fixed top-0 inset-x-0 z-50 h-[2px] bg-transparent pointer-events-none">
        <div
          ref={scrollBarRef}
          className="h-full w-full origin-left will-change-transform transition-colors duration-500"
          style={{
            transform: 'scaleX(0)',
            backgroundColor: activeEdition.accentHex,
          }}
        />
      </div>

      {/* Minimal preloader veil */}
      <AnimatePresence>
        {!sceneReady && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="fixed inset-0 z-50 bg-obsidian flex flex-col items-center justify-center gap-4"
          >
            <div className="w-10 h-10 rounded-full border border-champagne/30 border-t-champagne animate-spin" />
            <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-steel-muted">
              CALIBRATING STUDIO · CAL. 01
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <Navbar edition={activeEdition} onNavigate={scrollToSection} />

      {/* 5 Cohesive Scroll Sections */}
      <main className="relative z-10">
        <HeroSection
          edition={activeEdition}
          onExplore={() => scrollToSection('macro')}
          onJumpEditions={() => scrollToSection('editions')}
        />

        <MacroSection edition={activeEdition} />

        <CalibreSection edition={activeEdition} />

        <EditionSwitcher
          activeEditionId={activeEditionId}
          edition={activeEdition}
          onSelectEdition={setActiveEditionId}
          onRequestBoutique={() => scrollToSection('specs')}
        />

        <SpecsFooter
          edition={activeEdition}
          onScrollTop={() => scrollToSection('hero')}
        />
      </main>
    </div>
  );
}
