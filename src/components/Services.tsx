import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/studioData';

interface ServicesProps {
  onSelectService: (serviceValue: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const [activeId, setActiveId] = useState<string | null>(SERVICES[0].id);

  const handleToggle = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_1fr] lg:gap-10">
          <div>
            <span className="text-[0.72rem] font-medium tracking-[0.16em] text-muted uppercase">
              Services
            </span>
          </div>

          <div className="border-t border-hairline">
            {SERVICES.map((service) => {
              const isOpen = activeId === service.id;

              return (
                <article
                  key={service.id}
                  className="border-b border-hairline"
                >
                  <button
                    type="button"
                    onClick={() => handleToggle(service.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full cursor-pointer items-center justify-between py-7 text-left transition-colors"
                  >
                    <div className="flex items-baseline gap-6 sm:gap-8">
                      <span className="font-serif text-[1rem] italic text-muted transition-colors group-hover:text-ink">
                        {service.index}
                      </span>
                      <h2 className="text-[clamp(1.2rem,2.2vw,1.7rem)] font-normal tracking-[-0.02em] text-ink transition-opacity group-hover:opacity-80">
                        {service.title}
                      </h2>
                    </div>

                    <span
                      className={`ml-4 shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'text-ink'
                          : 'text-muted group-hover:text-ink'
                      }`}
                    >
                      {isOpen ? (
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      ) : (
                        <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} />
                      )}
                    </span>
                  </button>

                  {/* Smooth CSS grid-row accordion */}
                  <div
                    className={`grid transition-all duration-400 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="max-w-[630px] pb-8 pl-0 sm:pl-12">
                        <p className="mb-5 text-[0.93rem] font-light leading-[1.78] text-muted">
                          {service.description}
                        </p>

                        <div className="mb-6 flex flex-wrap gap-2">
                          {service.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-surface px-3.5 py-1.5 text-[0.74rem] font-normal tracking-[0.01em] text-ink"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <a
                          href="#contact"
                          onClick={() => onSelectService(service.inquiryValue)}
                          className="group/link inline-flex items-center gap-1.5 border-b border-ink pb-0.5 text-[0.82rem] font-medium text-ink transition-opacity hover:opacity-70"
                        >
                          <span>{service.inquiryLabel}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                            strokeWidth={1.6}
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
