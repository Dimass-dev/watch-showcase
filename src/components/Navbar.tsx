import { type WatchEdition } from '../data/watchData';

interface NavbarProps {
  edition: WatchEdition;
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Обзор' },
  { id: 'macro', label: 'Макро' },
  { id: 'calibre', label: 'Калибр' },
  { id: 'editions', label: 'Исполнения' },
  { id: 'specs', label: 'Спецификация' },
];

export default function Navbar({ edition, onNavigate }: NavbarProps) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 transition-colors duration-500">
      <div className="bg-obsidian/80 backdrop-blur-sm border-b border-steel/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <span
              className="w-2 h-2 rounded-full transition-colors duration-500"
              style={{
                backgroundColor: edition.accentHex,
                boxShadow: `0 0 12px ${edition.accentHex}`,
              }}
            />
            <div className="leading-none">
              <span className="block font-display text-lg tracking-[0.26em] uppercase text-steel-bright">
                VÉRONIQUE
              </span>
              <span className="block mt-0.5 font-mono text-[10px] tracking-[0.22em] text-steel-muted uppercase">
                CAL. 01 · CHRONOGRAPHE
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-7" aria-label="Разделы">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="font-mono text-[11px] tracking-[0.2em] uppercase text-steel-muted hover:text-steel-bright transition-colors duration-300"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block font-mono text-[11px] tracking-[0.16em] text-steel-muted">
              {edition.ref}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('specs')}
              className="px-3.5 py-1.5 text-[11px] font-mono tracking-[0.18em] uppercase border transition-colors duration-300 hover:bg-steel/10"
              style={{
                borderColor: `${edition.accentHex}66`,
                color: edition.accentSoftHex,
              }}
            >
              Запрос
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
