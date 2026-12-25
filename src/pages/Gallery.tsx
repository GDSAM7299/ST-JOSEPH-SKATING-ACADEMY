import { useEffect, useMemo, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { PageHero, Reveal, SectionHeading } from '../components/ui';
import { IMAGES, imgSrc } from '../data/images';
import { GALLERY } from '../data/content';

const CATEGORIES = ['All', 'Basketball', 'Skating', 'Training', 'Competitions', 'Achievements'] as const;

export default function Gallery() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = useMemo(
    () => (category === 'All' ? GALLERY : GALLERY.filter((g) => g.category === category)),
    [category]
  );

  const close = () => setLightbox(null);

  useEffect(() => {
    if (lightbox === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <>
      <PageHero
        image={IMAGES.heroGallery}
        eyebrow="Gallery"
        title="Life at the Academy"
        description="Training sessions, competition days, celebrations — the moments that make SJSA what it is."
      />

      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Photo Gallery"
              title="Browse by Category"
              description="Official academy photographs will be added here. Tap any photo to view it larger."
            />
          </Reveal>

          {/* Filters */}
          <Reveal delay={80}>
            <div className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-10 sm:flex-wrap sm:justify-center sm:px-0">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setCategory(c);
                    setLightbox(null);
                  }}
                  className={`min-h-[42px] shrink-0 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    category === c
                      ? 'bg-accent-500 text-white shadow-md shadow-accent-500/30'
                      : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Masonry-style grid */}
          <div className="mt-8 columns-1 gap-3 space-y-3 min-[375px]:columns-2 sm:mt-10 sm:gap-4 sm:space-y-4 md:columns-3">
            {items.map((item, i) => (
              <Reveal key={item.image.base + item.category} delay={(i % 6) * 50}>
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  aria-label={`View photo: ${item.image.alt}`}
                  className="group relative block w-full overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
                >
                  <img
                    src={imgSrc(item.image.base, 800)}
                    alt={item.image.alt}
                    loading="lazy"
                    className="block w-full transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-navy-950/80 via-transparent to-transparent p-3 opacity-100 transition-opacity duration-300 sm:p-4 sm:opacity-0 sm:group-hover:opacity-100">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-white">
                      {item.category}
                    </span>
                    <Expand className="h-4 w-4 text-white" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && items[lightbox] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/95 p-4 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close photo viewer"
            className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-accent-500 sm:right-4 sm:top-4"
          >
            <X className="h-6 w-6" />
          </button>
          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={imgSrc(items[lightbox].image.base, 1600)}
              alt={items[lightbox].image.alt}
              className="max-h-[75dvh] w-auto max-w-full rounded-xl object-contain shadow-2xl sm:max-h-[82dvh]"
            />
            <figcaption className="mt-3 flex justify-between text-xs text-navy-100/70">
              <span className="font-bold uppercase tracking-widest text-accent-400">
                {items[lightbox].category}
              </span>
              <span>
                {lightbox + 1} / {items.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
