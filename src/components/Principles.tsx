import { PRINCIPLES } from '../data/studioData';

export function Principles() {
  return (
    <section id="principles" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_1fr] lg:gap-10">
          <div>
            <span className="text-[0.72rem] font-medium tracking-[0.16em] text-muted uppercase">
              Principles
            </span>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-9">
            {PRINCIPLES.map((principle) => (
              <div
                key={principle.numeral}
                className="border-t border-hairline pt-6"
              >
                <span className="mb-4 block font-serif text-[1.25rem] italic text-accent">
                  {principle.numeral}
                </span>
                <h3 className="mb-3 text-[1.06rem] font-medium tracking-[-0.015em] text-ink">
                  {principle.title}
                </h3>
                <p className="text-[0.89rem] font-light leading-[1.76] text-muted">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
