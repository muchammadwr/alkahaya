import { useState } from 'react';
import { WORK_FILTERS, WORKS, type WorkCategory, type WorkItem } from '../data/studioData';

function WorkThumbnail({ item }: { item: WorkItem }) {
  const isDarkSurface =
    item.variant === 'obsidian' || item.variant === 'charcoal';

  const surfaceClasses: Record<WorkItem['variant'], string> = {
    'light-soft':
      'bg-gradient-to-br from-surface via-surface to-surface-alt text-ink',
    obsidian:
      'bg-gradient-to-br from-[#232327] via-[#1c1c20] to-[#34343b] text-[#f4f3ef]',
    stone:
      'bg-gradient-to-br from-surface-alt via-surface to-surface text-ink',
    charcoal:
      'bg-gradient-to-br from-[#19191d] via-[#222228] to-[#2e2e35] text-[#f4f3ef]',
  };

  return (
    <div
      className={`relative mb-4 flex h-[220px] flex-col justify-between overflow-hidden border border-hairline p-6 transition-transform duration-500 ease-out group-hover:-translate-y-1 ${surfaceClasses[item.variant]}`}
    >
      {/* Subtle architectural motif unique to each work */}
      <svg
        className={`pointer-events-none absolute inset-0 h-full w-full ${
          isDarkSurface ? 'opacity-[0.12]' : 'opacity-[0.09]'
        }`}
        viewBox="0 0 400 220"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {item.variant === 'light-soft' && (
          <>
            <line x1="0" y1="110" x2="400" y2="110" stroke="currentColor" strokeWidth="0.7" />
            <line x1="200" y1="0" x2="200" y2="220" stroke="currentColor" strokeWidth="0.7" />
            <circle cx="290" cy="110" r="64" stroke="currentColor" strokeWidth="0.7" />
          </>
        )}
        {item.variant === 'obsidian' && (
          <>
            <rect x="210" y="34" width="140" height="150" stroke="currentColor" strokeWidth="0.7" />
            <rect x="240" y="64" width="80" height="90" stroke="currentColor" strokeWidth="0.6" />
          </>
        )}
        {item.variant === 'stone' && (
          <>
            <path d="M0 155 Q 140 85, 270 120 T 400 75" stroke="currentColor" strokeWidth="0.8" />
            <path d="M0 180 Q 150 110, 280 145 T 400 105" stroke="currentColor" strokeWidth="0.5" />
          </>
        )}
        {item.variant === 'charcoal' && (
          <>
            <circle cx="280" cy="110" r="78" stroke="currentColor" strokeWidth="0.7" />
            <circle cx="280" cy="110" r="46" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 4" />
            <line x1="160" y1="110" x2="400" y2="110" stroke="currentColor" strokeWidth="0.6" />
          </>
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-end">
        <span className="font-serif text-[0.88rem] italic opacity-60">
          {item.year}
        </span>
      </div>

      <div className="relative z-10">
        <span className="text-[0.68rem] font-medium tracking-[0.14em] uppercase opacity-75">
          {item.label}
        </span>
      </div>
    </div>
  );
}

export function SelectedWorks() {
  const [activeFilter, setActiveFilter] = useState<WorkCategory>('all');

  const filteredWorks =
    activeFilter === 'all'
      ? WORKS
      : WORKS.filter((work) => work.category === activeFilter);

  return (
    <section id="works" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_1fr] lg:gap-10">
          <div>
            <span className="text-[0.72rem] font-medium tracking-[0.16em] text-muted uppercase">
              Selected Works
            </span>
          </div>

          <div>
            <div
              className="mb-9 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter selected works by discipline"
            >
              {WORK_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-[0.76rem] font-normal tracking-[0.02em] transition-all duration-200 ${
                      isActive
                        ? 'border-ink bg-ink text-canvas'
                        : 'border-hairline text-muted hover:border-ink hover:text-ink'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
              {filteredWorks.map((work) => (
                <article key={work.id} className="group">
                  <WorkThumbnail item={work} />
                  <div>
                    <h3 className="mb-2 text-[1.04rem] font-medium leading-[1.35] tracking-[-0.015em] text-ink">
                      {work.title}
                    </h3>
                    <p className="text-[0.87rem] font-light leading-[1.72] text-muted">
                      {work.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
