export function VisualStrip() {
  return (
    <section
      aria-label="Studio Visual Mood"
      className="mb-8 grid w-full grid-cols-1 md:grid-cols-2"
    >
      {/* Panel 01: Architecture & Code */}
      <div className="group relative flex h-[270px] items-end overflow-hidden bg-[#131316] p-7 sm:h-[360px] sm:p-10">
        {/* Atmospheric chiaroscuro light */}
        <div
          className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          style={{
            background:
              'radial-gradient(circle at 28% 36%, rgba(88, 86, 82, 0.42) 0%, rgba(28, 28, 31, 0.92) 58%, #101012 100%)',
          }}
        />
        {/* Minimal architectural hairline geometry */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
          viewBox="0 0 800 420"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <line x1="0" y1="210" x2="800" y2="210" stroke="#F4F3EF" strokeWidth="0.6" />
          <line x1="260" y1="0" x2="260" y2="420" stroke="#F4F3EF" strokeWidth="0.6" />
          <line x1="540" y1="0" x2="540" y2="420" stroke="#F4F3EF" strokeWidth="0.6" />
          <circle cx="260" cy="210" r="145" stroke="#F4F3EF" strokeWidth="0.6" />
          <circle cx="260" cy="210" r="88" stroke="#C5B69C" strokeWidth="0.5" strokeDasharray="3 5" />
          <rect x="460" y="95" width="160" height="230" stroke="#F4F3EF" strokeWidth="0.6" />
        </svg>
        <div className="editorial-grain pointer-events-none absolute inset-0" />

        <div className="relative z-10 flex w-full items-center justify-between">
          <span className="text-[0.7rem] font-normal tracking-[0.16em] text-[#f4f3ef]/75 uppercase">
            01 / Architecture &amp; Code
          </span>
          <span className="hidden font-serif text-[0.95rem] italic text-[#f4f3ef]/45 sm:inline">
            Precision Systems
          </span>
        </div>
      </div>

      {/* Panel 02: Intelligence & Growth */}
      <div className="group relative flex h-[270px] items-end overflow-hidden bg-[#1a1a1d] p-7 sm:h-[360px] sm:p-10">
        {/* Horizon diffused gradient */}
        <div
          className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          style={{
            background:
              'linear-gradient(156deg, #dcd9d0 0%, #8b8982 44%, #242428 52%, #111113 100%)',
          }}
        />
        {/* Subtle horizon geometry */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18]"
          viewBox="0 0 800 420"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            d="M0 245 Q 240 165, 480 215 T 800 170"
            stroke="#F4F3EF"
            strokeWidth="0.7"
          />
          <path
            d="M0 275 Q 260 195, 500 245 T 800 205"
            stroke="#F4F3EF"
            strokeWidth="0.5"
            strokeOpacity="0.6"
          />
          <line x1="0" y1="210" x2="800" y2="210" stroke="#F4F3EF" strokeWidth="0.4" strokeOpacity="0.5" />
        </svg>
        <div className="editorial-grain pointer-events-none absolute inset-0" />

        <div className="relative z-10 flex w-full items-center justify-between">
          <span className="text-[0.7rem] font-normal tracking-[0.16em] text-[#f4f3ef]/80 uppercase">
            02 / Intelligence &amp; Growth
          </span>
          <span className="hidden font-serif text-[0.95rem] italic text-[#f4f3ef]/50 sm:inline">
            Measured Momentum
          </span>
        </div>
      </div>
    </section>
  );
}
