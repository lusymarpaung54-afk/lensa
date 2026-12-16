import { Bookmark, Grid3X3, Home, Plus, Users } from 'lucide-react';
import { NavTab } from '../types/exhibition';

interface TopBarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenSubmit: () => void;
}

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'feed', label: 'Beranda' },
  { id: 'grid', label: 'Jelajah Grid' },
  { id: 'saved', label: 'Tersimpan' },
  { id: 'curators', label: 'Kurator' },
];

export function TopBar({
  activeTab,
  onSelectTab,
  onOpenSubmit,
}: TopBarProps) {
  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('feed')}
            className="font-serif text-2xl font-semibold tracking-tight text-neutral-950 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Lensa Ruang
          </button>

          {/* Zone 2: 4 single-line text navigation links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-neutral-950'
                      : 'text-neutral-500 hover:text-neutral-900'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-[#C83E2B]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA button */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenSubmit}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-neutral-950 hover:bg-[#C83E2B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" strokeWidth={2} />
              <span>Kirim Karya</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom navigation bar (48px height so combined sticky height stays <= 15% of 844px) */}
      <nav
        aria-label="Navigasi seluler"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 h-12 bg-white/95 backdrop-blur-sm border-t border-neutral-200 grid grid-cols-4"
      >
        <button
          type="button"
          onClick={() => onSelectTab('feed')}
          aria-label="Beranda"
          aria-current={activeTab === 'feed' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
            activeTab === 'feed' ? 'text-[#C83E2B]' : 'text-neutral-500'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Beranda</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('grid')}
          aria-label="Jelajah Grid"
          aria-current={activeTab === 'grid' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
            activeTab === 'grid' ? 'text-[#C83E2B]' : 'text-neutral-500'
          }`}
        >
          <Grid3X3 className="w-4 h-4" />
          <span>Grid</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('saved')}
          aria-label="Tersimpan"
          aria-current={activeTab === 'saved' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
            activeTab === 'saved' ? 'text-[#C83E2B]' : 'text-neutral-500'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Tersimpan</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('curators')}
          aria-label="Kurator"
          aria-current={activeTab === 'curators' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
            activeTab === 'curators' ? 'text-[#C83E2B]' : 'text-neutral-500'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Kurator</span>
        </button>
      </nav>
    </>
  );
}
