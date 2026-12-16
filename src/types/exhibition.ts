export type PhotoCategory =
  | 'Semua'
  | 'Jalanan'
  | 'Arsitektur'
  | 'Potret'
  | 'Monokrom'
  | 'Alam'
  | 'Benda Mati';

export type NavTab = 'feed' | 'grid' | 'saved' | 'curators';

export interface PhotoComment {
  id: string;
  authorName: string;
  authorHandle: string;
  text: string;
  createdAt: string;
}

export interface ExifData {
  camera: string;
  lens: string;
  aperture: string;
  shutter: string;
  iso: string;
}

export interface ExhibitionPhoto {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  category: Exclude<PhotoCategory, 'Semua'>;
  location: string;
  room: string;
  publishedAt: string;
  photographerName: string;
  photographerHandle: string;
  photographerCity: string;
  likes: number;
  likedByMe: boolean;
  savedByMe: boolean;
  aspectRatio: '3/4' | '1/1' | '4/3';
  exif: ExifData;
  comments: PhotoComment[];
}

export interface PhotographerProfile {
  handle: string;
  name: string;
  city: string;
  discipline: string;
  bio: string;
  following: boolean;
  featuredPhotoId: string;
}

export interface ExhibitionStory {
  id: string;
  label: string;
  subtitle: string;
  curatorName: string;
  photoId: string;
  imageUrl: string;
  note: string;
  viewed: boolean;
}

export interface PhotoSubmissionInput {
  title: string;
  photographerName: string;
  photographerHandle: string;
  location: string;
  category: Exclude<PhotoCategory, 'Semua'>;
  camera: string;
  lens: string;
  aperture: string;
  shutter: string;
  iso: string;
  caption: string;
  imageUrl: string;
}

export interface SubmissionErrors {
  title?: string;
  photographerName?: string;
  photographerHandle?: string;
  location?: string;
  caption?: string;
  imageUrl?: string;
}
