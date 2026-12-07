import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Clock, Flame } from "lucide-react";
import { Stars } from "@/components/icons";
import { WA_DEFAULT, MAPS_ROUTE, IMAGES } from "@/data/site";

const TITLE_LINES = [
  { text: "Las hamburguesas que", accent: false },
  { text: "conquistaron Huauchinango,", accent: true },
  { text: "directo a tu mesa o hasta tu auto.", accent: false }
];

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section ref={ref} id="inicio" className="relative overflow-x-clip overflow-y-hidden pt-24 sm:pt-28" data-testid="hero-section">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-gold/10 blur-[140px]" />
        <div className="absolute bottom-0 right-[-10%] h-[380px] w-[520px] rounded-full bg-crimson/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-24">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur"
            data-testid="hero-social-proof-pill"
          >
            <Stars className="text-sm" />
            <span className="text-xs font-semibold tracking-wide text-white/90 sm:text-sm">
              5.0 en Google · +4 años sirviendo en Huauchinango
            </span>
          </motion.div>

          <h1 className="mt-6 font-display text-[2.6rem] leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.2rem]">
            {TITLE_LINES.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${line.accent ? "text-gold" : "text-white"}`}
                  initial={{ y: "112%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, delay: 0.3 + i * 0.14, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Carne jugosa, ingredientes frescos y el sazón que nos respalda desde hace 5 años.{" "}
            <span className="font-semibold text-white">Abiertos todos los días hasta las 12:00 a.m.</span>{" "}
            para matar el antojo nocturno.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-whatsapp-btn"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-crimson px-7 py-4 text-base font-bold text-white shadow-[0_8px_40px_rgba(225,29,72,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f01d4e] hover:shadow-[0_12px_50px_rgba(225,29,72,0.55)]"
            >
              📲 Pedir a Domicilio (WhatsApp)
            </a>
            <a
              href={MAPS_ROUTE}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-maps-btn"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-base font-bold text-white/90 transition-all duration-300 hover:border-gold hover:text-gold"
            >
              <MapPin className="h-5 w-5" /> Cómo Llegar (Zacamila)
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-7 flex items-center gap-2 font-mono text-xs tracking-wider text-white/50"
          >
            <Clock className="h-4 w-4 text-wa" />
            ABIERTO HOY · CERRAMOS 12:00 A.M.
          </motion.div>
        </div>

        <div className="relative">
          <motion.div style={{ y: glowY }} className="absolute inset-0 -z-10" aria-hidden="true">
            <div className="absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/25 blur-[90px]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="overflow-hidden rounded-t-[10rem] rounded-b-3xl border border-gold/25 shadow-[0_40px_120px_rgba(245,158,11,0.18)]">
              <motion.img
                style={{ y: imgY }}
                src={IMAGES.hero}
                alt="Hamburguesa doble con queso fundido y tocino recién salida de la plancha"
                className="h-[340px] w-full scale-110 object-cover sm:h-[440px] lg:h-[540px]"
                loading="eager"
                data-testid="hero-burger-image"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -left-3 top-8 flex items-center gap-2 rounded-full border border-white/10 bg-ink/85 px-4 py-2.5 backdrop-blur-xl sm:-left-6"
              data-testid="hero-open-chip"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-wa" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-wa" />
              </span>
              <span className="text-xs font-bold text-white sm:text-sm">Abierto hasta las 12:00 a.m.</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -right-2 bottom-10 flex items-center gap-2.5 rounded-2xl border border-gold/30 bg-ink/85 px-4 py-3 backdrop-blur-xl sm:-right-5"
              data-testid="hero-signature-chip"
            >
              <Flame className="h-5 w-5 text-flame" />
              <div className="leading-tight">
                <p className="font-display text-sm text-gold">LA KRUSTACEA</p>
                <p className="font-mono text-[10px] tracking-widest text-white/60">DIRECTO DE LA PLANCHA</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
