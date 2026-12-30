export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_1fr] lg:gap-10">
          <div>
            <span className="text-[0.72rem] font-medium tracking-[0.16em] text-muted uppercase">
              About
            </span>
          </div>

          <div>
            <blockquote className="mb-8 max-w-[640px] font-serif text-[clamp(1.75rem,3vw,2.55rem)] font-medium leading-[1.18] tracking-[-0.015em] text-ink">
              &laquo;Good digital systems are as simple as possible.&raquo;
            </blockquote>

            <div className="flex max-w-[560px] flex-col gap-5 text-[0.94rem] font-light leading-[1.8] text-muted">
              <p>
                Modern businesses rarely fail from a lack of tools—they stall
                from disconnected execution. Building software without analytics
                creates blind spots; running advertising without data
                intelligence wastes capital.
              </p>
              <p>
                At AlkaHaya Studio, we bridge engineering, machine intelligence,
                and growth strategy under one unified roof—prioritizing
                precision, calm aesthetics, and verifiable outcomes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
