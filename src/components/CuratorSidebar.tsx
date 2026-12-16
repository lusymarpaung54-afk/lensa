import { ExhibitionPhoto, PhotographerProfile } from '../types/exhibition';
import { getInitials } from '../utils/exhibitionLogic';

interface CuratorSidebarProps {
  photos: ExhibitionPhoto[];
  photographers: PhotographerProfile[];
  activePhotographer: string | null;
  onToggleFollow: (handle: string) => void;
  onSelectPhotographer: (handle: string | null) => void;
  onViewAllCurators: () => void;
}

export function CuratorSidebar({
  photos,
  photographers,
  activePhotographer,
  onToggleFollow,
  onSelectPhotographer,
  onViewAllCurators,
}: CuratorSidebarProps) {
  const totalLikes = photos.reduce((sum, p) => sum + p.likes, 0);
  const savedCount = photos.filter((p) => p.savedByMe).length;

  return (
    <aside
      aria-label="Informasi Pameran dan Kurator"
      className="hidden lg:block w-80 shrink-0 space-y-6"
    >
      {/* Active Exhibition Program Card */}
      <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-5 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#C83E2B]">
            Pameran Berlangsung
          </p>
          <h2 className="font-serif text-2xl font-semibold text-neutral-950 leading-snug">
            Cahaya, Sunyi & Ruang Nusantara
          </h2>
          <p className="text-xs text-neutral-500">
            10–30 Desember 2026
            <br />
            Kurator: Ardiansyah Putra
          </p>
        </div>

        <p className="text-sm text-neutral-600 leading-relaxed">
          Kurasi fotografi kontemporer yang mempertemukan ritme jalanan,
          arsitektur brutalist, potret kriya, dan lanskap vulkanik dalam satu
          galeri interaktif.
        </p>

        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-neutral-200">
          <div>
            <span className="block text-lg font-semibold text-neutral-950 tabular-nums">
              {photos.length}
            </span>
            <span className="text-xs text-neutral-500">Karya</span>
          </div>
          <div>
            <span className="block text-lg font-semibold text-neutral-950 tabular-nums">
              {totalLikes.toLocaleString('id-ID')}
            </span>
            <span className="text-xs text-neutral-500">Apresiasi</span>
          </div>
          <div>
            <span className="block text-lg font-semibold text-neutral-950 tabular-nums">
              {savedCount}
            </span>
            <span className="text-xs text-neutral-500">Tersimpan</span>
          </div>
        </div>
      </div>

      {/* Participating Photographers */}
      <div className="border border-neutral-200 rounded-xl p-5 space-y-4 bg-white">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-neutral-950">
            Fotografer Pameran
          </h3>
          <button
            type="button"
            onClick={onViewAllCurators}
            className="text-xs font-medium text-neutral-500 hover:text-neutral-950 cursor-pointer"
          >
            Lihat semua
          </button>
        </div>

        <div className="space-y-3.5">
          {photographers.slice(0, 5).map((person) => {
            const isSelected = activePhotographer === person.handle;
            return (
              <div
                key={person.handle}
                className="flex items-center justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() =>
                    onSelectPhotographer(isSelected ? null : person.handle)
                  }
                  className="flex items-center gap-3 min-w-0 text-left cursor-pointer group"
                >
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-serif text-sm font-semibold shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#C83E2B] text-white'
                        : 'bg-neutral-100 text-neutral-800 group-hover:bg-neutral-200'
                    }`}
                  >
                    {getInitials(person.name)}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-neutral-950 truncate group-hover:underline">
                      {person.name}
                    </span>
                    <span className="block text-xs text-neutral-500 truncate">
                      {person.city} · @{person.handle}
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleFollow(person.handle)}
                  className={`text-xs font-medium px-2.5 py-1 rounded-md shrink-0 cursor-pointer transition-colors ${
                    person.following
                      ? 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                      : 'text-[#C83E2B] hover:bg-[#C83E2B]/10'
                  }`}
                >
                  {person.following ? 'Mengikuti' : 'Ikuti'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <footer className="px-1 text-xs text-neutral-400 space-y-1">
        <p>Lensa Ruang · Galeri Fotografi Kontemporer</p>
        <p>Jakarta · Yogyakarta · Bandung · Bali</p>
      </footer>
    </aside>
  );
}
