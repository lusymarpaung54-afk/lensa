import { Heart, MessageCircle } from 'lucide-react';
import { ExhibitionPhoto } from '../types/exhibition';
import { formatCompactCount } from '../utils/exhibitionLogic';
import { ExhibitionImage } from './ExhibitionImage';

interface ExploreGridViewProps {
  photos: ExhibitionPhoto[];
  onOpenLightbox: (photoId: string) => void;
  emptyTitle?: string;
  emptySubtitle?: string;
  onResetFilters?: () => void;
}

export function ExploreGridView({
  photos,
  onOpenLightbox,
  emptyTitle = 'Belum ada karya ditemukan',
  emptySubtitle = 'Coba ubah kategori atau kata kunci pencarian untuk melihat karya lainnya.',
  onResetFilters,
}: ExploreGridViewProps) {
  if (photos.length === 0) {
    return (
      <div className="border border-neutral-200 rounded-xl p-12 text-center space-y-3 bg-neutral-50">
        <p className="font-serif text-2xl font-semibold text-neutral-900">
          {emptyTitle}
        </p>
        <p className="text-sm text-neutral-500 max-w-md mx-auto">
          {emptySubtitle}
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-2 px-4 py-2 text-xs font-medium bg-neutral-950 text-white rounded-lg hover:bg-[#C83E2B] transition-colors cursor-pointer"
          >
            Tampilkan Semua Karya
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      data-testid="explore-photo-grid"
      className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-4"
    >
      {photos.map((photo) => (
        <button
          key={photo.id}
          type="button"
          onClick={() => onOpenLightbox(photo.id)}
          aria-label={`Buka karya ${photo.title} oleh ${photo.photographerName}`}
          className="group relative aspect-square bg-neutral-100 rounded-lg overflow-hidden text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#C83E2B]"
        >
          <ExhibitionImage
            src={photo.imageUrl}
            alt={`${photo.title} oleh ${photo.photographerName}`}
            title={photo.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-3.5 text-white">
            <p className="font-serif text-lg font-semibold leading-tight line-clamp-1">
              {photo.title}
            </p>
            <p className="text-xs text-neutral-200 mt-0.5 truncate">
              {photo.photographerName} · {photo.category}
            </p>
            <div className="flex items-center gap-4 mt-2 text-xs font-medium tabular-nums">
              <span className="inline-flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 fill-white" />
                {formatCompactCount(photo.likes)}
              </span>
              <span className="inline-flex items-center gap-1">
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                {photo.comments.length}
              </span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
