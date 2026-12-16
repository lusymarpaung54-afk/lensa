import {
  ExhibitionPhoto,
  PhotoCategory,
  PhotoSubmissionInput,
  PhotographerProfile,
  SubmissionErrors,
} from '../types/exhibition';

export interface PhotoFilterOptions {
  category: PhotoCategory;
  query: string;
  photographerHandle: string | null;
  savedOnly?: boolean;
}

export function filterPhotos(
  photos: ExhibitionPhoto[],
  options: PhotoFilterOptions
): ExhibitionPhoto[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  return photos.filter((photo) => {
    if (options.savedOnly && !photo.savedByMe) {
      return false;
    }
    if (options.category !== 'Semua' && photo.category !== options.category) {
      return false;
    }
    if (
      options.photographerHandle &&
      photo.photographerHandle !== options.photographerHandle
    ) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }

    const searchable = [
      photo.title,
      photo.caption,
      photo.photographerName,
      photo.photographerHandle,
      photo.location,
      photo.category,
      photo.exif.camera,
      photo.exif.lens,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}

export function toggleLikePhoto(
  photos: ExhibitionPhoto[],
  photoId: string,
  forceLike?: boolean
): ExhibitionPhoto[] {
  return photos.map((photo) => {
    if (photo.id !== photoId) return photo;
    const nextLiked = forceLike !== undefined ? forceLike : !photo.likedByMe;
    if (nextLiked === photo.likedByMe) return photo;
    return {
      ...photo,
      likedByMe: nextLiked,
      likes: Math.max(0, photo.likes + (nextLiked ? 1 : -1)),
    };
  });
}

export function toggleBookmarkPhoto(
  photos: ExhibitionPhoto[],
  photoId: string
): ExhibitionPhoto[] {
  return photos.map((photo) =>
    photo.id === photoId ? { ...photo, savedByMe: !photo.savedByMe } : photo
  );
}

export function addCommentToPhoto(
  photos: ExhibitionPhoto[],
  photoId: string,
  commentInput: { authorName: string; authorHandle: string; text: string }
): ExhibitionPhoto[] {
  const trimmed = commentInput.text.trim();
  if (!trimmed) return photos;

  return photos.map((photo) => {
    if (photo.id !== photoId) return photo;
    const newComment = {
      id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      authorName: commentInput.authorName.trim() || 'Pengunjung Galeri',
      authorHandle: commentInput.authorHandle.trim() || 'pengunjung',
      text: trimmed,
      createdAt: 'Baru saja',
    };
    return {
      ...photo,
      comments: [...photo.comments, newComment],
    };
  });
}

export function toggleFollowPhotographer(
  photographers: PhotographerProfile[],
  handle: string
): PhotographerProfile[] {
  return photographers.map((person) =>
    person.handle === handle
      ? { ...person, following: !person.following }
      : person
  );
}

export function validateSubmission(
  input: PhotoSubmissionInput
): SubmissionErrors {
  const errors: SubmissionErrors = {};

  if (!input.title.trim()) {
    errors.title = 'Judul karya wajib diisi.';
  }
  if (!input.photographerName.trim()) {
    errors.photographerName = 'Nama fotografer wajib diisi.';
  }
  if (!input.photographerHandle.trim()) {
    errors.photographerHandle = 'Nama pengguna (@handle) wajib diisi.';
  }
  if (!input.location.trim()) {
    errors.location = 'Lokasi pemotretan wajib diisi.';
  }
  if (!input.caption.trim() || input.caption.trim().length < 10) {
    errors.caption = 'Cerita kuratorial minimal 10 karakter.';
  }
  if (!input.imageUrl.trim()) {
    errors.imageUrl = 'Silakan unggah berkas foto terlebih dahulu.';
  }

  return errors;
}

export function createSubmittedPhoto(
  input: PhotoSubmissionInput
): ExhibitionPhoto {
  const cleanHandle = input.photographerHandle
    .trim()
    .replace(/^@+/, '')
    .toLowerCase()
    .replace(/\s+/g, '.');

  return {
    id: `photo-${Date.now()}`,
    title: input.title.trim(),
    caption: input.caption.trim(),
    imageUrl: input.imageUrl.trim(),
    category: input.category,
    location: input.location.trim(),
    room: 'Galeri Terbuka · Kiriman Pengunjung',
    publishedAt: 'Baru saja',
    photographerName: input.photographerName.trim(),
    photographerHandle: cleanHandle || 'pengunjung.karya',
    photographerCity: input.location.trim(),
    likes: 1,
    likedByMe: true,
    savedByMe: false,
    aspectRatio: '4/3',
    exif: {
      camera: input.camera.trim() || 'Kamera Digital',
      lens: input.lens.trim() || '35mm',
      aperture: input.aperture.trim() || 'f/2.8',
      shutter: input.shutter.trim() || '1/250s',
      iso: input.iso.trim() || '200',
    },
    comments: [],
  };
}

export function formatCompactCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace('.0', '')}rb`;
  }
  return String(count);
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'LR';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}
