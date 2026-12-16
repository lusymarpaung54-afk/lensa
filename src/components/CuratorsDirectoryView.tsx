import { ExhibitionPhoto, PhotographerProfile } from '../types/exhibition';
import { getInitials } from '../utils/exhibitionLogic';
import { ExhibitionImage } from './ExhibitionImage';

interface CuratorsDirectoryViewProps {
  photographers: PhotographerProfile[];
  photos: ExhibitionPhoto[];
  onToggleFollow: (handle: string) => void;
  onInspectPhotographerWorks: (handle: string) => void;
}

export function CuratorsDirectoryView({
  photographers,
  photos,
  onToggleFollow,
  onInspectPhotographerWorks,
}: CuratorsDirectoryViewProps) {
  return (
    <section className="space-y-6">
      <div className="border-b border-neutral-200 pb-4">
        <p className="text-xs font-medium text-[#C83E2B]">
          Direktori Partisipan
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-neutral-950 mt-1">
          Fotografer & Kurator Pameran
        </h1>
        <p className="text-sm text-neutral-600 mt-2 max-w-2xl">
          Enam fotografer terpilih dari berbagai kota di Indonesia menghadirkan
          perspektif visual lintas genre untuk pameran edisi Desember 2026.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {photographers.map((person) => {
          const personPhotos = photos.filter(
            (p) => p.photographerHandle === person.handle
          );
          const leadPhoto =
            photos.find((p) => p.id === person.featuredPhotoId) ??
            personPhotos[0];
          const totalLikes = personPhotos.reduce((sum, p) => sum + p.likes, 0);

          return (
            <article
              key={person.handle}
              className="border border-neutral-200 rounded-xl overflow-hidden bg-white flex flex-col"
            >
              {leadPhoto && (
                <div className="aspect-[16/10] bg-neutral-100 overflow-hidden">
                  <ExhibitionImage
                    src={leadPhoto.imageUrl}
                    alt={`Karya unggulan ${person.name}`}
                    title={leadPhoto.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-neutral-950 text-white font-serif text-lg font-semibold flex items-center justify-center shrink-0">
                      {getInitials(person.name)}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base font-semibold text-neutral-950 truncate">
                        {person.name}
                      </h2>
                      <p className="text-xs text-neutral-500 truncate">
                        @{person.handle} <span aria-hidden="true">·</span>{' '}
                        {person.city}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs font-medium text-[#C83E2B]">
                    {person.discipline}
                  </p>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {person.bio}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-neutral-100">
                  <div className="flex items-center gap-3 text-xs text-neutral-500 tabular-nums">
                    <span>{personPhotos.length} karya dipamerkan</span>
                    <span aria-hidden="true">·</span>
                    <span>{totalLikes.toLocaleString('id-ID')} apresiasi</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onInspectPhotographerWorks(person.handle)}
                      className="flex-1 px-3 py-2 text-xs font-medium bg-neutral-950 text-white hover:bg-[#C83E2B] rounded-lg transition-colors cursor-pointer"
                    >
                      Lihat Karya
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFollow(person.handle)}
                      className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        person.following
                          ? 'border-neutral-200 bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                          : 'border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-50'
                      }`}
                    >
                      {person.following ? 'Mengikuti' : 'Ikuti'}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
