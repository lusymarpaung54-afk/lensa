import { FormEvent, useState } from 'react';
import {
  Bookmark,
  Check,
  Heart,
  Info,
  Maximize2,
  MessageCircle,
  Share2,
} from 'lucide-react';
import { ExhibitionPhoto } from '../types/exhibition';
import { formatCompactCount, getInitials } from '../utils/exhibitionLogic';
import { ExhibitionImage } from './ExhibitionImage';

interface PhotoFeedCardProps {
  photo: ExhibitionPhoto;
  isFollowing: boolean;
  onToggleLike: (photoId: string, forceLike?: boolean) => void;
  onToggleSave: (photoId: string) => void;
  onToggleFollow: (handle: string) => void;
  onAddComment: (photoId: string, text: string) => void;
  onOpenLightbox: (photoId: string) => void;
  onFilterPhotographer: (handle: string) => void;
}

export function PhotoFeedCard({
  photo,
  isFollowing,
  onToggleLike,
  onToggleSave,
  onToggleFollow,
  onAddComment,
  onOpenLightbox,
  onFilterPhotographer,
}: PhotoFeedCardProps) {
  const [commentText, setCommentText] = useState('');
  const [showHeartBurst, setShowHeartBurst] = useState(false);
  const [showExifOverlay, setShowExifOverlay] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const aspectClass =
    photo.aspectRatio === '3/4'
      ? 'aspect-[4/5]'
      : photo.aspectRatio === '1/1'
        ? 'aspect-square'
        : 'aspect-[4/3]';

  const handleDoubleTapLike = () => {
    onToggleLike(photo.id, true);
    setShowHeartBurst(true);
    window.setTimeout(() => setShowHeartBurst(false), 700);
  };

  const handleShare = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(
          `${window.location.origin}/?karya=${photo.id}`
        );
      }
    } catch {
      // Clipboard fallback ignored cleanly
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(photo.id, commentText);
    setCommentText('');
  };

  return (
    <article className="bg-white border border-neutral-200 rounded-xl overflow-hidden">
      {/* Post Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => onFilterPhotographer(photo.photographerHandle)}
            aria-label={`Lihat karya ${photo.photographerName}`}
            className="w-9 h-9 rounded-full bg-neutral-900 text-white font-serif text-sm font-semibold flex items-center justify-center shrink-0 cursor-pointer hover:bg-[#C83E2B] transition-colors"
          >
            {getInitials(photo.photographerName)}
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <button
                type="button"
                onClick={() => onFilterPhotographer(photo.photographerHandle)}
                className="text-sm font-semibold text-neutral-950 hover:underline truncate cursor-pointer"
              >
                {photo.photographerName}
              </button>
              <span aria-hidden="true" className="hidden sm:inline text-neutral-300">
                ·
              </span>
              <span className="hidden sm:inline text-xs text-neutral-500 truncate">
                @{photo.photographerHandle}
              </span>
            </div>
            <p className="text-xs text-neutral-500 truncate">
              {photo.location} <span aria-hidden="true">·</span> {photo.room}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleFollow(photo.photographerHandle)}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isFollowing
              ? 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              : 'text-[#C83E2B] hover:bg-[#C83E2B]/10'
          }`}
        >
          {isFollowing ? 'Mengikuti' : 'Ikuti'}
        </button>
      </div>

      {/* Photo Frame */}
      <div
        className={`relative w-full ${aspectClass} bg-neutral-100 overflow-hidden select-none`}
        onDoubleClick={handleDoubleTapLike}
      >
        <ExhibitionImage
          src={photo.imageUrl}
          alt={`${photo.title} oleh ${photo.photographerName}`}
          title={photo.title}
          className="w-full h-full object-cover"
        />

        {/* Double-click Heart Burst */}
        {showHeartBurst && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <Heart className="w-20 h-20 text-white fill-white drop-shadow-lg animate-heart-pop" />
          </div>
        )}

        {/* EXIF Overlay Scrim (toggled on demand) */}
        {showExifOverlay && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent p-4 pt-10 text-white">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <span className="block text-neutral-300">Kamera</span>
                <span className="font-mono">{photo.exif.camera}</span>
              </div>
              <div>
                <span className="block text-neutral-300">Lensa</span>
                <span className="font-mono">{photo.exif.lens}</span>
              </div>
              <div>
                <span className="block text-neutral-300">Bukaan & Rana</span>
                <span className="font-mono tabular-nums">
                  {photo.exif.aperture} · {photo.exif.shutter}
                </span>
              </div>
              <div>
                <span className="block text-neutral-300">ISO</span>
                <span className="font-mono tabular-nums">{photo.exif.iso}</span>
              </div>
            </div>
          </div>
        )}

        {/* Subtle frame action buttons */}
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowExifOverlay((prev) => !prev)}
            aria-label={`Tampilkan data EXIF ${photo.title}`}
            aria-pressed={showExifOverlay}
            className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
          >
            <Info className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onOpenLightbox(photo.id)}
            aria-label={`Perbesar karya ${photo.title}`}
            className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Action Bar & Metadata */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onToggleLike(photo.id)}
              aria-label={
                photo.likedByMe
                  ? `Batalkan suka ${photo.title}`
                  : `Sukai ${photo.title}`
              }
              aria-pressed={photo.likedByMe}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-800 hover:text-[#C83E2B] transition-colors cursor-pointer"
            >
              <Heart
                className={`w-5 h-5 transition-transform duration-150 ${
                  photo.likedByMe
                    ? 'fill-[#C83E2B] text-[#C83E2B] scale-110'
                    : 'text-neutral-800'
                }`}
              />
              <span className="tabular-nums">
                {formatCompactCount(photo.likes)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenLightbox(photo.id)}
              aria-label={`Komentar pada ${photo.title}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-800 hover:text-neutral-950 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="tabular-nums">{photo.comments.length}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              aria-label={`Bagikan tautan ${photo.title}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4 text-emerald-700" />
                  <span className="text-xs text-emerald-700">Disalin</span>
                </>
              ) : (
                <Share2 className="w-4 h-4" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(photo.id)}
            aria-label={
              photo.savedByMe
                ? `Hapus ${photo.title} dari tersimpan`
                : `Simpan ${photo.title}`
            }
            aria-pressed={photo.savedByMe}
            className="p-1.5 text-neutral-700 hover:text-neutral-950 transition-colors cursor-pointer"
          >
            <Bookmark
              className={`w-5 h-5 ${
                photo.savedByMe ? 'fill-neutral-950 text-neutral-950' : ''
              }`}
            />
          </button>
        </div>

        {/* Title & Curatorial Caption */}
        <div>
          <button
            type="button"
            onClick={() => onOpenLightbox(photo.id)}
            className="text-left font-serif text-xl font-semibold text-neutral-950 hover:text-[#C83E2B] transition-colors cursor-pointer"
          >
            {photo.title}
          </button>
          <p className="mt-1 text-sm leading-relaxed text-neutral-700">
            <span className="font-semibold text-neutral-950 mr-1.5">
              @{photo.photographerHandle}
            </span>
            {photo.caption}
          </p>
        </div>

        {/* Unboxed EXIF & Category Metadata Line */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500">
          <span>{photo.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">{photo.exif.camera}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            {photo.exif.lens} {photo.exif.aperture}
          </span>
          <span aria-hidden="true">·</span>
          <span>{photo.publishedAt}</span>
        </div>

        {/* Comments Preview */}
        {photo.comments.length > 0 && (
          <div className="pt-2 border-t border-neutral-100 space-y-1.5">
            {photo.comments.slice(-2).map((comment) => (
              <p key={comment.id} className="text-xs text-neutral-700">
                <span className="font-semibold text-neutral-950 mr-1.5">
                  @{comment.authorHandle}
                </span>
                {comment.text}
              </p>
            ))}
            {photo.comments.length > 2 && (
              <button
                type="button"
                onClick={() => onOpenLightbox(photo.id)}
                className="text-xs font-medium text-neutral-500 hover:text-neutral-900 cursor-pointer"
              >
                Lihat semua {photo.comments.length} komentar
              </button>
            )}
          </div>
        )}

        {/* Inline Quick Comment Form */}
        <form
          onSubmit={handleCommentSubmit}
          className="pt-2 border-t border-neutral-100 flex items-center gap-2"
        >
          <label htmlFor={`comment-${photo.id}`} className="sr-only">
            Tulis komentar untuk {photo.title}
          </label>
          <input
            id={`comment-${photo.id}`}
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Tulis apresiasi atau komentar..."
            className="flex-1 text-xs sm:text-sm bg-transparent py-1.5 text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!commentText.trim()}
            className="text-xs font-semibold text-[#C83E2B] disabled:text-neutral-300 px-2 py-1 cursor-pointer disabled:cursor-default"
          >
            Kirim
          </button>
        </form>
      </div>
    </article>
  );
}
