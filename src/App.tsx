import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CuratorSidebar } from './components/CuratorSidebar';
import { CuratorsDirectoryView } from './components/CuratorsDirectoryView';
import { ExploreGridView } from './components/ExploreGridView';
import { LightboxModal } from './components/LightboxModal';
import { PhotoFeedCard } from './components/PhotoFeedCard';
import { StoriesStrip } from './components/StoriesStrip';
import { StoryViewerModal } from './components/StoryViewerModal';
import { SubmitPhotoModal } from './components/SubmitPhotoModal';
import { TopBar } from './components/TopBar';
import {
  PHOTO_CATEGORIES,
  SEED_PHOTOGRAPHERS,
  SEED_PHOTOS,
  SEED_STORIES,
} from './data/seedExhibition';
import {
  ExhibitionPhoto,
  ExhibitionStory,
  NavTab,
  PhotoCategory,
  PhotoSubmissionInput,
  PhotographerProfile,
} from './types/exhibition';
import {
  addCommentToPhoto,
  createSubmittedPhoto,
  filterPhotos,
  toggleBookmarkPhoto,
  toggleFollowPhotographer,
  toggleLikePhoto,
} from './utils/exhibitionLogic';

const STORAGE_KEYS = {
  photos: 'lensa-ruang:photos:v1',
  photographers: 'lensa-ruang:photographers:v1',
  stories: 'lensa-ruang:stories:v1',
};

function loadStoredState<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [photos, setPhotos] = useState<ExhibitionPhoto[]>(() =>
    loadStoredState(STORAGE_KEYS.photos, SEED_PHOTOS)
  );
  const [photographers, setPhotographers] = useState<PhotographerProfile[]>(
    () => loadStoredState(STORAGE_KEYS.photographers, SEED_PHOTOGRAPHERS)
  );
  const [stories, setStories] = useState<ExhibitionStory[]>(() =>
    loadStoredState(STORAGE_KEYS.stories, SEED_STORIES)
  );

  const [activeTab, setActiveTab] = useState<NavTab>('feed');
  const [selectedCategory, setSelectedCategory] =
    useState<PhotoCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePhotographer, setActivePhotographer] = useState<string | null>(
    null
  );

  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);
  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.photos, JSON.stringify(photos));
    } catch {
      // Ignore storage quota errors
    }
  }, [photos]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.photographers,
        JSON.stringify(photographers)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [photographers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.stories,
        JSON.stringify(stories)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [stories]);

  const followingSet = useMemo(() => {
    return new Set(
      photographers.filter((p) => p.following).map((p) => p.handle)
    );
  }, [photographers]);

  const filteredPhotos = useMemo(() => {
    return filterPhotos(photos, {
      category: selectedCategory,
      query: searchQuery,
      photographerHandle: activePhotographer,
      savedOnly: activeTab === 'saved',
    });
  }, [photos, selectedCategory, searchQuery, activePhotographer, activeTab]);

  const activeLightboxIndex = useMemo(() => {
    if (!lightboxPhotoId) return -1;
    return filteredPhotos.findIndex((p) => p.id === lightboxPhotoId);
  }, [filteredPhotos, lightboxPhotoId]);

  const activeLightboxPhoto = useMemo(() => {
    if (!lightboxPhotoId) return null;
    return photos.find((p) => p.id === lightboxPhotoId) ?? null;
  }, [photos, lightboxPhotoId]);

  const handleToggleLike = (photoId: string, forceLike?: boolean) => {
    setPhotos((prev) => toggleLikePhoto(prev, photoId, forceLike));
  };

  const handleToggleSave = (photoId: string) => {
    setPhotos((prev) => toggleBookmarkPhoto(prev, photoId));
  };

  const handleAddComment = (photoId: string, text: string) => {
    setPhotos((prev) =>
      addCommentToPhoto(prev, photoId, {
        authorName: 'Pengunjung Pameran',
        authorHandle: 'pengunjung.galeri',
        text,
      })
    );
  };

  const handleToggleFollow = (handle: string) => {
    setPhotographers((prev) => toggleFollowPhotographer(prev, handle));
  };

  const handleOpenStory = (storyId: string) => {
    const idx = stories.findIndex((s) => s.id === storyId);
    if (idx === -1) return;
    setStories((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, viewed: true } : s))
    );
    setActiveStoryIndex(idx);
  };

  const handleSelectStoryIndex = (index: number) => {
    setStories((prev) =>
      prev.map((s, i) => (i === index ? { ...s, viewed: true } : s))
    );
    setActiveStoryIndex(index);
  };

  const handleSubmitPhoto = (input: PhotoSubmissionInput) => {
    const created = createSubmittedPhoto(input);
    setPhotos((prev) => [created, ...prev]);

    setPhotographers((prev) => {
      const exists = prev.some((p) => p.handle === created.photographerHandle);
      if (exists) return prev;
      return [
        {
          handle: created.photographerHandle,
          name: created.photographerName,
          city: created.photographerCity,
          discipline: `Fotografi ${created.category}`,
          bio: created.caption,
          following: true,
          featuredPhotoId: created.id,
        },
        ...prev,
      ];
    });

    setSelectedCategory('Semua');
    setSearchQuery('');
    setActivePhotographer(null);
    setActiveTab('feed');
  };

  const resetFilters = () => {
    setSelectedCategory('Semua');
    setSearchQuery('');
    setActivePhotographer(null);
  };

  const activePhotographerObj = photographers.find(
    (p) => p.handle === activePhotographer
  );

  const renderFilterBar = () => (
    <div className="space-y-3">
      <div className="relative">
        <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <label htmlFor="exhibition-search" className="sr-only">
          Cari judul foto, fotografer, kamera, atau lokasi
        </label>
        <input
          id="exhibition-search"
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari judul karya, fotografer, kamera, atau kota..."
          className="w-full pl-10 pr-9 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 placeholder:text-neutral-400 focus:bg-white focus:border-neutral-950 focus:outline-none transition-colors"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Hapus pencarian"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-900 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div
        role="tablist"
        aria-label="Filter kategori fotografi"
        className="flex items-center gap-1.5 overflow-x-auto pb-1"
      >
        {PHOTO_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-neutral-950 text-white'
                  : 'bg-neutral-100 text-neutral-600 hover:text-neutral-950 hover:bg-neutral-200'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {activePhotographer && (
        <div className="flex items-center justify-between px-3.5 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-xs">
          <span className="text-neutral-700">
            Menampilkan karya oleh{' '}
            <strong className="text-neutral-950">
              {activePhotographerObj?.name ?? `@${activePhotographer}`}
            </strong>
          </span>
          <button
            type="button"
            onClick={() => setActivePhotographer(null)}
            className="font-medium text-[#C83E2B] hover:underline cursor-pointer"
          >
            Tampilkan semua
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-neutral-950 pb-16 md:pb-12">
      <TopBar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'feed' && tab !== 'grid') {
            setActivePhotographer(null);
          }
        }}
        onOpenSubmit={() => setSubmitModalOpen(true)}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'feed' && (
          <div className="flex items-start justify-center gap-10">
            {/* Main IG-Style Exhibition Feed Column */}
            <div className="w-full max-w-[640px] space-y-6">
              <StoriesStrip
                stories={stories}
                onOpenStory={handleOpenStory}
              />

              {renderFilterBar()}

              {filteredPhotos.length === 0 ? (
                <div className="border border-neutral-200 rounded-xl p-12 text-center space-y-3 bg-neutral-50">
                  <p className="font-serif text-2xl font-semibold text-neutral-900">
                    Tidak ada karya yang cocok
                  </p>
                  <p className="text-sm text-neutral-500 max-w-md mx-auto">
                    Coba bersihkan filter pencarian atau pilih kategori lain
                    untuk melanjutkan tur pameran.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-2 px-4 py-2 text-xs font-medium bg-neutral-950 text-white rounded-lg hover:bg-[#C83E2B] transition-colors cursor-pointer"
                  >
                    Tampilkan Semua Karya
                  </button>
                </div>
              ) : (
                <div className="space-y-6" data-testid="feed-posts-list">
                  {filteredPhotos.map((photo) => (
                    <PhotoFeedCard
                      key={photo.id}
                      photo={photo}
                      isFollowing={followingSet.has(photo.photographerHandle)}
                      onToggleLike={handleToggleLike}
                      onToggleSave={handleToggleSave}
                      onToggleFollow={handleToggleFollow}
                      onAddComment={handleAddComment}
                      onOpenLightbox={(id) => setLightboxPhotoId(id)}
                      onFilterPhotographer={(handle) =>
                        setActivePhotographer((prev) =>
                          prev === handle ? null : handle
                        )
                      }
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Desktop Curatorial Sidebar */}
            <CuratorSidebar
              photos={photos}
              photographers={photographers}
              activePhotographer={activePhotographer}
              onToggleFollow={handleToggleFollow}
              onSelectPhotographer={(handle) => setActivePhotographer(handle)}
              onViewAllCurators={() => setActiveTab('curators')}
            />
          </div>
        )}

        {activeTab === 'grid' && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <p className="text-xs font-medium text-[#C83E2B]">
                  Katalog Visual
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-neutral-950 mt-1">
                  Jelajah Grid Pameran
                </h1>
              </div>
              <p className="text-xs text-neutral-500 tabular-nums">
                Menampilkan {filteredPhotos.length} dari {photos.length} karya
              </p>
            </div>

            {renderFilterBar()}

            <ExploreGridView
              photos={filteredPhotos}
              onOpenLightbox={(id) => setLightboxPhotoId(id)}
              onResetFilters={resetFilters}
            />
          </section>
        )}

        {activeTab === 'saved' && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <p className="text-xs font-medium text-[#C83E2B]">
                  Kurasi Pribadi
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-neutral-950 mt-1">
                  Koleksi Tersimpan
                </h1>
              </div>
              <p className="text-xs text-neutral-500 tabular-nums">
                {filteredPhotos.length} karya disimpan
              </p>
            </div>

            <ExploreGridView
              photos={filteredPhotos}
              onOpenLightbox={(id) => setLightboxPhotoId(id)}
              emptyTitle="Belum ada karya tersimpan"
              emptySubtitle="Tekan ikon penanda (bookmark) pada foto di Beranda untuk menyimpannya ke koleksi pribadi Anda."
              onResetFilters={() => {
                resetFilters();
                setActiveTab('feed');
              }}
            />
          </section>
        )}

        {activeTab === 'curators' && (
          <CuratorsDirectoryView
            photographers={photographers}
            photos={photos}
            onToggleFollow={handleToggleFollow}
            onInspectPhotographerWorks={(handle) => {
              setActivePhotographer(handle);
              setSelectedCategory('Semua');
              setActiveTab('grid');
            }}
          />
        )}
      </main>

      <LightboxModal
        photo={activeLightboxPhoto}
        hasPrev={activeLightboxIndex > 0}
        hasNext={
          activeLightboxIndex !== -1 &&
          activeLightboxIndex < filteredPhotos.length - 1
        }
        isFollowing={
          activeLightboxPhoto
            ? followingSet.has(activeLightboxPhoto.photographerHandle)
            : false
        }
        onClose={() => setLightboxPhotoId(null)}
        onPrev={() => {
          if (activeLightboxIndex > 0) {
            setLightboxPhotoId(filteredPhotos[activeLightboxIndex - 1].id);
          }
        }}
        onNext={() => {
          if (
            activeLightboxIndex !== -1 &&
            activeLightboxIndex < filteredPhotos.length - 1
          ) {
            setLightboxPhotoId(filteredPhotos[activeLightboxIndex + 1].id);
          }
        }}
        onToggleLike={(id) => handleToggleLike(id)}
        onToggleSave={handleToggleSave}
        onToggleFollow={handleToggleFollow}
        onAddComment={handleAddComment}
      />

      <StoryViewerModal
        stories={stories}
        activeIndex={activeStoryIndex}
        onClose={() => setActiveStoryIndex(null)}
        onSelectIndex={handleSelectStoryIndex}
        onOpenPhotoInGallery={(photoId) => setLightboxPhotoId(photoId)}
      />

      <SubmitPhotoModal
        open={submitModalOpen}
        onClose={() => setSubmitModalOpen(false)}
        onSubmit={handleSubmitPhoto}
      />
    </div>
  );
}
