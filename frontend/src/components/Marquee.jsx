import { MARQUEE_ITEMS } from "@/data/site";

export const Marquee = () => {
  const strip = (ariaHidden) => (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden || undefined}>
      {MARQUEE_ITEMS.map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center">
          <span
            className={`whitespace-nowrap px-6 font-display text-xl uppercase tracking-wider sm:px-10 sm:text-3xl ${
              i % 3 === 0 ? "text-gold" : i % 3 === 1 ? "text-white/85" : "text-outline"
            }`}
          >
            {item}
          </span>
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-crimson" fill="currentColor" aria-hidden="true">
            <path d="M12 2l2.4 7.2H22l-6 4.4 2.3 7.2-6.3-4.5-6.3 4.5L8 13.6 2 9.2h7.6L12 2z" />
          </svg>
        </span>
      ))}
    </div>
  );

  return (
    <section className="mt-14 overflow-hidden border-y border-white/10 bg-surface/70 py-6 sm:mt-20 sm:py-8" data-testid="marquee-band">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {strip(false)}
        {strip(true)}
      </div>
    </section>
  );
};

export default Marquee;
