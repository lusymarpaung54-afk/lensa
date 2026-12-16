import { ExhibitionStory } from '../types/exhibition';
import { ExhibitionImage } from './ExhibitionImage';

interface StoriesStripProps {
  stories: ExhibitionStory[];
  onOpenStory: (storyId: string) => void;
}

export function StoriesStrip({ stories, onOpenStory }: StoriesStripProps) {
  return (
    <section
      aria-label="Sorotan Pameran"
      className="border-b border-neutral-200 pb-5 mb-6"
    >
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="text-xs font-medium tracking-wide text-neutral-500">
          Sorotan Ruang Pamer
        </h2>
        <span className="text-xs text-neutral-400 tabular-nums">
          {stories.length} ruang aktif
        </span>
      </div>

      <div className="flex items-center gap-5 overflow-x-auto pb-1">
        {stories.map((story) => (
          <button
            key={story.id}
            type="button"
            onClick={() => onOpenStory(story.id)}
            className="group flex flex-col items-center gap-2 shrink-0 cursor-pointer focus-visible:rounded-lg"
          >
            <div
              className={`p-[2.5px] rounded-full transition-transform duration-200 group-hover:scale-[1.03] ${
                story.viewed
                  ? 'bg-neutral-300'
                  : 'bg-gradient-to-tr from-[#C83E2B] via-[#E07A5F] to-neutral-900'
              }`}
            >
              <div className="p-[2px] bg-white rounded-full">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-neutral-100">
                  <ExhibitionImage
                    src={story.imageUrl}
                    alt={`Sorotan ${story.label}`}
                    title={story.label}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            <span className="text-xs font-medium text-neutral-700 group-hover:text-neutral-950 whitespace-nowrap max-w-[76px] truncate">
              {story.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
