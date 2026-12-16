import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ExhibitionStory } from '../types/exhibition';
import { ExhibitionImage } from './ExhibitionImage';

interface StoryViewerModalProps {
  stories: ExhibitionStory[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  onOpenPhotoInGallery: (photoId: string) => void;
}

export function StoryViewerModal({
  stories,
  activeIndex,
  onClose,
  onSelectIndex,
  onOpenPhotoInGallery,
}: StoryViewerModalProps) {
  const story =
    activeIndex !== null && stories[activeIndex] ? stories[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && activeIndex > 0) {
        onSelectIndex(activeIndex - 1);
      }
      if (e.key === 'ArrowRight' && activeIndex < stories.length - 1) {
        onSelectIndex(activeIndex + 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, stories.length, onClose, onSelectIndex]);

  if (activeIndex === null || !story) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Sorotan pameran ${story.label}`}
      className="fixed inset-0 z-50 bg-neutral-950/95 flex items-center justify-center p-4"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup sorotan"
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="relative w-full max-w-md aspect-[9/15] max-h-[88vh] rounded-2xl overflow-hidden bg-neutral-900 shadow-2xl flex flex-col justify-between">
        <ExhibitionImage
          src={story.imageUrl}
          alt={story.label}
          title={story.label}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Top Progress Bars & Header */}
        <div className="relative z-10 bg-gradient-to-b from-black/75 via-black/35 to-transparent p-4 space-y-3">
          <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${stories.length}, minmax(0, 1fr))` }}>
            {stories.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Sorotan ${item.label}`}
                onClick={() => onSelectIndex(idx)}
                className="h-1 rounded-full overflow-hidden bg-white/30 cursor-pointer"
              >
                <span
                  className={`block h-full transition-all ${
                    idx <= activeIndex ? 'w-full bg-white' : 'w-0'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between text-white">
            <div>
              <p className="text-sm font-semibold">{story.label}</p>
              <p className="text-xs text-neutral-200">{story.subtitle}</p>
            </div>
          </div>
        </div>

        {/* Left/Right Controls */}
        <div className="relative z-10 flex items-center justify-between px-3">
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={() => onSelectIndex(activeIndex - 1)}
            aria-label="Sorotan sebelumnya"
            className="w-9 h-9 rounded-full bg-black/45 text-white hover:bg-black/70 disabled:opacity-25 flex items-center justify-center cursor-pointer disabled:cursor-default"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            disabled={activeIndex === stories.length - 1}
            onClick={() => onSelectIndex(activeIndex + 1)}
            aria-label="Sorotan berikutnya"
            className="w-9 h-9 rounded-full bg-black/45 text-white hover:bg-black/70 disabled:opacity-25 flex items-center justify-center cursor-pointer disabled:cursor-default"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Bottom Curatorial Note Scrim */}
        <div className="relative z-10 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-5 pt-12 text-white space-y-3">
          <p className="text-sm leading-relaxed text-neutral-100">
            {story.note}
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenPhotoInGallery(story.photoId);
            }}
            className="w-full py-2.5 px-4 text-xs font-semibold bg-white text-neutral-950 hover:bg-[#C83E2B] hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            Buka Karya di Galeri
          </button>
        </div>
      </div>
    </div>
  );
}
