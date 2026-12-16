import { FormEvent, useEffect, useState } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
  X,
} from 'lucide-react';
import { ExhibitionPhoto } from '../types/exhibition';
import { formatCompactCount, getInitials } from '../utils/exhibitionLogic';
import { ExhibitionImage } from './ExhibitionImage';

interface LightboxModalProps {
  photo: ExhibitionPhoto | null;
  hasPrev: boolean;
  hasNext: boolean;
  isFollowing: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleLike: (photoId: string) => void;
  onToggleSave: (photoId: string) => void;
  onToggleFollow: (handle: string) => void;
  onAddComment: (photoId: string, text: string) => void;
}

export function LightboxModal({
  photo,
  hasPrev,
  hasNext,
  isFollowing,
  onClose,
  onPrev,
  onNext,
  onToggleLike,
  onToggleSave,
  onToggleFollow,
  onAddComment,
}: LightboxModalProps) {
  const [commentText, setCommentText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!photo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext) onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photo, hasPrev, hasNext, onClose, onPrev, onNext]);

  if (!photo) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(photo.id, commentText);
    setCommentText('');
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(
          `${window.location.origin}/?karya=${photo.id}`
        );
      }
    } catch {
      // Ignore clipboard failure
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detail karya ${photo.title}`}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup pratinjau"
        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 text-neutral-950 hover:bg-white flex items-center justify-center shadow-sm cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Prev / Next Navigation */}
      {hasPrev && (
        <button
          type="button"
          onClick={onPrev}
          aria-label="Karya sebelumnya"
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 text-neutral-950 hover:bg-white items-center justify-center shadow-sm cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}
      {hasNext && (
        <button
          type="button"
          onClick={onNext}
          aria-label="Karya berikutnya"
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 text-neutral-950 hover:bg-white items-center justify-center shadow-sm cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}

      <div className="bg-white rounded-xl overflow-hidden max-w-5xl w-full max-h-[90vh] grid grid-cols-1 md:grid-cols-[1.25fr_1fr] shadow-2xl">
        {/* Left High-Resolution Image */}
        <div className="relative bg-neutral-950 flex items-center justify-center min-h-[260px] max-h-[45vh] md:max-h-[90vh] overflow-hidden">
          <ExhibitionImage
            src={photo.imageUrl}
            alt={`${photo.title} oleh ${photo.photographerName}`}
            title={photo.title}
            className="w-full h-full object-contain"
          />
          {hasPrev && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Karya sebelumnya (seluler)"
              className="md:hidden absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
          {hasNext && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Karya berikutnya (seluler)"
              className="md:hidden absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Right Curatorial Panel & Comments */}
        <div className="flex flex-col max-h-[45vh] md:max-h-[90vh] bg-white">
          {/* Photographer Header */}
          <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-neutral-200">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-neutral-950 text-white font-serif text-sm font-semibold flex items-center justify-center shrink-0">
                {getInitials(photo.photographerName)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-neutral-950 truncate">
                  {photo.photographerName}
                </p>
                <p className="text-xs text-neutral-500 truncate">
                  @{photo.photographerHandle} <span aria-hidden="true">·</span>{' '}
                  {photo.location}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onToggleFollow(photo.photographerHandle)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer transition-colors ${
                isFollowing
                  ? 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  : 'text-[#C83E2B] hover:bg-[#C83E2B]/10'
              }`}
            >
              {isFollowing ? 'Mengikuti' : 'Ikuti'}
            </button>
          </div>

          {/* Scrollable Caption, EXIF, and Comments */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            <div>
              <p className="text-xs text-neutral-500">
                {photo.room} <span aria-hidden="true">·</span> {photo.category}
              </p>
              <h2 className="font-serif text-2xl font-semibold text-neutral-950 mt-1">
                {photo.title}
              </h2>
              <p className="text-sm text-neutral-700 leading-relaxed mt-2">
                {photo.caption}
              </p>
            </div>

            {/* Structured EXIF Details */}
            <dl className="grid grid-cols-2 gap-3 py-3 border-y border-neutral-200 text-xs">
              <div>
                <dt className="text-neutral-500">Kamera</dt>
                <dd className="font-mono text-neutral-900 mt-0.5">
                  {photo.exif.camera}
                </dd>
              </div>
              <div>
                <dt className="text-neutral-500">Lensa</dt>
                <dd className="font-mono text-neutral-900 mt-0.5">
                  {photo.exif.lens}
                </dd>
              </div>
              <div>
                <dt className="text-neutral-500">Bukaan & Rana</dt>
                <dd className="font-mono text-neutral-900 tabular-nums mt-0.5">
                  {photo.exif.aperture} · {photo.exif.shutter}
                </dd>
              </div>
              <div>
                <dt className="text-neutral-500">Sensitivitas</dt>
                <dd className="font-mono text-neutral-900 tabular-nums mt-0.5">
                  ISO {photo.exif.iso}
                </dd>
              </div>
            </dl>

            {/* Comments List */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-neutral-500">
                Komentar Pengunjung ({photo.comments.length})
              </h3>
              {photo.comments.length === 0 ? (
                <p className="text-xs text-neutral-400">
                  Belum ada komentar. Jadilah yang pertama memberi apresiasi.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {photo.comments.map((comment) => (
                    <div key={comment.id} className="text-sm">
                      <span className="font-semibold text-neutral-950 mr-1.5">
                        @{comment.authorHandle}
                      </span>
                      <span className="text-neutral-700">{comment.text}</span>
                      <span className="block text-[11px] text-neutral-400 mt-0.5">
                        {comment.createdAt}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer Actions & Comment Form */}
          <div className="border-t border-neutral-200 p-4 space-y-3 bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onToggleLike(photo.id)}
                  aria-label={
                    photo.likedByMe ? 'Batalkan suka' : 'Sukai karya ini'
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 hover:text-[#C83E2B] cursor-pointer"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      photo.likedByMe ? 'fill-[#C83E2B] text-[#C83E2B]' : ''
                    }`}
                  />
                  <span className="tabular-nums">
                    {formatCompactCount(photo.likes)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-neutral-950 cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{copied ? 'Tautan disalin' : 'Bagikan'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onToggleSave(photo.id)}
                aria-label={
                  photo.savedByMe ? 'Hapus dari tersimpan' : 'Simpan karya'
                }
                className="p-1.5 text-neutral-800 hover:text-neutral-950 cursor-pointer"
              >
                <Bookmark
                  className={`w-5 h-5 ${
                    photo.savedByMe ? 'fill-neutral-950 text-neutral-950' : ''
                  }`}
                />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 pt-2 border-t border-neutral-100"
            >
              <label htmlFor="lightbox-comment-input" className="sr-only">
                Tambahkan komentar
              </label>
              <input
                id="lightbox-comment-input"
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Tambahkan komentar..."
                className="flex-1 text-sm py-1.5 text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!commentText.trim()}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-neutral-950 hover:bg-[#C83E2B] disabled:bg-neutral-200 disabled:text-neutral-400 rounded-lg transition-colors cursor-pointer disabled:cursor-default"
              >
                Kirim
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
