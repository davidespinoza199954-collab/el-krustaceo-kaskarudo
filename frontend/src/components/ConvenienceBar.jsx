import { Utensils, Car, Bike } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const MODES = [
  {
    icon: Utensils,
    title: "Consumo en el lugar",
    desc: "Ven con tus amigos o familia y disfruta recién salido de la plancha.",
    testid: "mode-dine-in"
  },
  {
    icon: Car,
    title: "Pedidos desde el auto",
    desc: "¿Vas de paso por Zacamila? Pide por teléfono y te entregamos sin que bajes.",
    testid: "mode-car-pickup"
  },
  {
    icon: Bike,
    title: "Entrega a domicilio",
    desc: "Llevamos tu orden caliente hasta la puerta de tu casa en Huauchinango.",
    testid: "mode-delivery"
  }
];

export const ConvenienceBar = () => (
  <section className="relative z-20 px-4 sm:px-8" data-testid="convenience-bar">
    <div className="mx-auto -mt-2 grid max-w-7xl gap-4 sm:-mt-6 md:grid-cols-3">
      {MODES.map((mode, i) => (
        <Reveal key={mode.testid} delay={i * 0.1} className="h-full">
          <div
            data-testid={mode.testid}
            className="group flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-surface/90 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_16px_50px_rgba(245,158,11,0.12)] sm:p-6"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold transition-transform duration-300 group-hover:scale-110">
              <mode.icon className="h-5 w-5" />
            </span>
            <span className="block">
              <span className="block font-display text-lg tracking-wide text-white">{mode.title}</span>
              <span className="mt-1.5 block text-sm leading-relaxed text-white/60">{mode.desc}</span>
            </span>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

export default ConvenienceBar;
