import { ArrowDownRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="pt-16 pb-20 sm:pt-24 sm:pb-24">
      <div className="mx-auto w-full max-w-[1180px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.35fr_0.85fr] lg:gap-14">
          <div className="animate-fade-up">
            <p className="mb-6 text-[0.7rem] font-medium tracking-[0.18em] text-muted uppercase">
              Digital Craft &amp; Applied Intelligence
            </p>
            <h1 className="text-[clamp(2.85rem,6.4vw,5.15rem)] font-medium leading-[1.04] tracking-[-0.038em] text-ink">
              Clarity in
              <br />
              <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.02em]">
                digital
              </span>{' '}
              systems.
            </h1>
          </div>

          <div className="animate-fade-up-delay pb-1.5">
            <p className="mb-8 max-w-[390px] text-[0.95rem] font-light leading-[1.78] text-muted">
              AlkaHaya Studio combines software engineering, applied data &amp;
              AI, and performance marketing into calm, scalable digital
              ecosystems built for measurable growth.
            </p>

            <a
              href="#services"
              className="group inline-flex items-center gap-2.5 rounded-full border border-ink px-6 py-2.5 text-[0.72rem] font-medium tracking-[0.1em] text-ink uppercase transition-all duration-300 hover:bg-ink hover:text-canvas"
            >
              <span>Explore Services</span>
              <ArrowDownRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={1.6}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
