import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon, Star } from "@/components/icons";
import { MENU } from "@/data/site";

const MenuCard = ({ item, featured = false }) => (
  <article
    data-testid={`menu-card-${item.id}`}
    className={`group relative flex h-full overflow-hidden rounded-3xl border border-white/10 bg-cardk transition-all duration-500 hover:border-gold/40 hover:shadow-[0_24px_70px_rgba(245,158,11,0.13)] ${
      featured ? "sm:col-span-2 flex-col lg:flex-row" : "flex-col"
    }`}
  >
    <div className={`relative overflow-hidden ${featured ? "h-64 lg:h-auto lg:w-[46%] lg:min-h-[320px]" : "h-56"}`}>
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        data-testid={`menu-image-${item.id}`}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cardk via-transparent to-transparent opacity-80" aria-hidden="true" />
      <span
        className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest backdrop-blur ${item.tagClass}`}
        data-testid={`menu-tag-${item.id}`}
      >
        <Star className="h-3 w-3" /> {item.tag}
      </span>
    </div>

    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-xl tracking-wide text-white sm:text-2xl" data-testid={`menu-name-${item.id}`}>
          {item.name}
        </h3>
        <span className="shrink-0 font-mono text-xl font-bold text-gold sm:text-2xl" data-testid={`menu-price-${item.id}`}>
          {item.price}
        </span>
      </div>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-white/60 sm:text-[15px]">{item.desc}</p>
      <a
        href={item.wa}
        target="_blank"
        rel="noopener noreferrer"
        data-testid={`menu-cta-${item.id}`}
        className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-wa/40 px-5 py-3 text-sm font-bold text-wa transition-all duration-300 hover:bg-wa hover:text-white hover:shadow-[0_8px_30px_rgba(37,211,102,0.35)]"
      >
        <WhatsAppIcon className="h-4 w-4" /> Pedir esta por WhatsApp
      </a>
    </div>
  </article>
);

export const MenuSection = () => (
  <section id="menu" className="relative overflow-hidden px-4 py-20 sm:px-8 sm:py-28" data-testid="menu-section">
    <div className="pointer-events-none absolute left-[-10%] top-1/3 h-[420px] w-[420px] rounded-full bg-crimson/10 blur-[130px]" aria-hidden="true" />
    <div className="mx-auto max-w-7xl">
      <Reveal>
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-gold">El menú</p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          Nuestras <span className="text-gold">Especialidades</span> de la Casa
        </h2>
        <p className="mt-4 max-w-xl text-base text-white/60 sm:text-lg">
          Preparadas al momento. Elige tu favorita y agrégale papas o refresco.
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {MENU.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="h-full"
          >
            <MenuCard item={item} featured={item.featured} />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MenuSection;
