import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { IMAGES } from "@/data/site";

const STATS = [
  { number: "5+", label: "Años perfeccionando el sabor" },
  { number: "12 AM", label: "Abiertos todos los días" },
  { number: "5.0★", label: "Calificación en Google" }
];

export const Story = () => (
  <section id="historia" className="relative overflow-hidden px-4 py-20 sm:px-8 sm:py-28" data-testid="story-section">
    <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <Reveal className="relative">
        <div className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-gold/10 blur-3xl" aria-hidden="true" />
        <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.5)]">
          <motion.img
            src={IMAGES.fachada}
            alt="Fachada iluminada de El Krustaceo Kaskarudo de noche, con humo saliendo de la plancha"
            loading="lazy"
            data-testid="story-facade-image"
            className="h-[320px] w-full object-cover sm:h-[440px]"
            initial={{ scale: 1.12 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" aria-hidden="true" />
          <div className="absolute bottom-5 left-5 rounded-2xl border border-white/10 bg-ink/80 px-5 py-3 backdrop-blur-xl" data-testid="story-location-chip">
            <p className="font-display text-lg text-gold">Zacamila · Huauchinango, Pue.</p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/60">La parada obligada de la noche</p>
          </div>
        </div>
      </Reveal>

      <div>
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-gold">Nuestra historia</p>
          <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight text-white sm:text-5xl">
            Más que hamburguesas, <span className="text-gold">5 años siendo tu parada obligada</span> en Zacamila
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            En El Krustaceo Kaskarudo creemos que una buena hamburguesa no necesita rodeos: pan suave, carne con sabor
            real y un servicio donde te sientes como en casa. Llevamos casi cinco años perfeccionando nuestra receta en
            Huauchinango para ser ese lugar confiable al que siempre quieres volver, ya sea para cenar temprano o para
            salvar la noche antes de la medianoche.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
            {STATS.map((stat) => (
              <div key={stat.number} data-testid={`story-stat-${stat.number.replace(/[^a-z0-9]/gi, "").toLowerCase()}`}>
                <p className="font-display text-3xl text-gold sm:text-5xl">{stat.number}</p>
                <p className="mt-2 text-xs leading-snug text-white/55 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Story;
