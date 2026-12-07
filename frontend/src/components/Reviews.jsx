import { BadgeCheck, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { GoogleG, Star } from "@/components/icons";
import { REVIEWS, GOOGLE_REVIEW_LINK } from "@/data/site";

const ReviewCard = ({ review, index }) => (
  <Reveal delay={index * 0.1} className="h-full">
    <article
      data-testid={`review-card-${review.id}`}
      className="flex h-full flex-col rounded-3xl border border-white/10 bg-cardk p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40"
    >
      <div className="flex items-center justify-between">
        <div className="flex gap-1 text-gold" aria-label="Calificación de 5 estrellas">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4" />
          ))}
        </div>
        <GoogleG className="h-5 w-5" />
      </div>

      <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-gold" data-testid={`review-metric-${review.id}`}>
        “{review.metric}”
      </p>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-white/80">“{review.text}”</p>

      <footer className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold to-crimson font-display text-sm text-ink">
          {review.initials}
        </span>
        <div className="leading-tight">
          <p className="text-sm font-bold text-white" data-testid={`review-author-${review.id}`}>{review.author}</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-white/50">
            {review.role}
            <BadgeCheck className="h-3.5 w-3.5 text-sky-400" aria-label="Reseña verificada" />
          </p>
        </div>
      </footer>
    </article>
  </Reveal>
);

export const Reviews = () => (
  <section id="resenas" className="relative overflow-hidden px-4 py-20 sm:px-8 sm:py-28" data-testid="reviews-section">
    <div className="pointer-events-none absolute right-[-8%] top-16 h-[380px] w-[380px] rounded-full bg-gold/10 blur-[120px]" aria-hidden="true" />
    <div className="mx-auto max-w-7xl">
      <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-gold">Prueba social</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight tracking-tight text-white sm:text-5xl">
            <span className="text-gold">5.0 Estrellas:</span> Lo que dicen nuestros clientes en Huauchinango
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div
            data-testid="reviews-badge"
            className="relative flex items-center gap-5 rounded-3xl border border-gold/40 bg-gradient-to-br from-gold/15 to-crimson/10 p-6"
          >
            <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-2 border-gold bg-ink/70">
              <span className="font-display text-4xl leading-none text-gold">5.0</span>
              <span className="mt-1 flex gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-2.5 w-2.5" />
                ))}
              </span>
            </div>
            <div>
              <p className="font-display text-xl leading-snug text-white sm:text-2xl">
                4+ Años de Tradición
                <br />
                y Calidad <span className="text-gold">5/5</span>
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-white/50">
                <GoogleG className="h-3.5 w-3.5" /> Verificado en Google
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {REVIEWS.map((review, i) => (
          <ReviewCard key={review.id} review={review} index={i} />
        ))}
      </div>

      <Reveal delay={0.2} className="mt-10 text-center">
        <a
          href={GOOGLE_REVIEW_LINK}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="reviews-google-cta"
          className="group inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold/40 px-7 py-3.5 text-sm font-bold text-gold transition-all duration-300 hover:bg-gold hover:text-ink hover:shadow-[0_10px_40px_rgba(245,158,11,0.35)]"
        >
          ¿Ya nos visitaste? Déjanos tu opinión de 5 estrellas en Google
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </Reveal>
    </div>
  </section>
);

export default Reviews;
