export function BrandLogo() {
  return (
    <span className="group inline-flex items-center gap-3 select-none">
      {/* Sleek interlocking ribbon monogram */}
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#A855F7] via-[#7E22CE] to-[#3B82F6] p-[1.5px] shadow-[0_6px_20px_rgba(147,51,234,0.4)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
        <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#120824]">
          <svg viewBox="0 0 28 28" fill="none" className="h-5 w-5" aria-hidden="true">
            <path
              d="M6.5 21L13.5 6.5L20.5 21"
              stroke="white"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9.5 16.5H17.5"
              stroke="#C084FC"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="21.5" cy="9" r="2.2" fill="#38BDF8" />
          </svg>
        </span>
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-bold tracking-tight text-white">
          Ankit<span className="text-[#C084FC]">.</span>
        </span>
        <span className="mt-0.5 text-[10px] font-medium tracking-wide text-white/55">
          Developer
        </span>
      </span>
    </span>
  );
}
