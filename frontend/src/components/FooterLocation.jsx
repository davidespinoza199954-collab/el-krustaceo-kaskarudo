import { MapPin, Clock, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { BurgerMark, WhatsAppIcon } from "@/components/icons";
import { WA_DEFAULT, MAPS_ROUTE, MAPS_EMBED, PHONE_DISPLAY, PHONE_TEL } from "@/data/site";

const CONTACT_ROWS = [
  { icon: MapPin, label: "Dirección", value: "Naupan, Zacamila, 73178 Huauchinango, Pue.", testid: "footer-address" },
  { icon: Clock, label: "Horario", value: "Abierto hoy hasta las 12:00 a.m.", testid: "footer-hours" },
  { icon: Phone, label: "Teléfono directo", value: PHONE_DISPLAY, href: PHONE_TEL, testid: "footer-phone" }
];

export const FooterLocation = () => (
  <footer id="ubicacion" className="relative border-t border-white/10 bg-surface/60 px-4 pb-10 pt-20 sm:px-8 sm:pt-28" data-testid="footer-location">
    <div className="mx-auto max-w-7xl">
      <Reveal>
        <h2 className="max-w-2xl font-display text-4xl leading-tight tracking-tight text-white sm:text-5xl">
          ¿Listo para ordenar? <span className="text-gold">Te esperamos hoy mismo</span>
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal delay={0.1}>
          <div className="space-y-5">
            {CONTACT_ROWS.map((row) => (
              <div key={row.testid} className="flex items-start gap-4" data-testid={row.testid}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
                  <row.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/45">{row.label}</p>
                  {row.href ? (
                    <a href={row.href} data-testid={`${row.testid}-link`} className="mt-1 block text-lg font-bold text-white transition-colors hover:text-gold sm:text-xl">
                      {row.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-lg font-bold text-white sm:text-xl">{row.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-whatsapp-btn"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-wa px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_35px_rgba(37,211,102,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-wadark sm:text-base"
            >
              <WhatsAppIcon className="h-5 w-5" /> 📲 Hacer Pedido por WhatsApp
            </a>
            <a
              href={PHONE_TEL}
              data-testid="footer-call-btn"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:border-gold hover:text-gold sm:text-base"
            >
              <Phone className="h-4 w-4" /> Llamar al Local ({PHONE_DISPLAY})
            </a>
            <a
              href={MAPS_ROUTE}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-maps-route-btn"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/40 px-6 py-3.5 text-sm font-bold text-gold transition-all duration-300 hover:bg-gold hover:text-ink sm:text-base"
            >
              <MapPin className="h-4 w-4" /> 🗺️ Abrir ruta en Google Maps
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="h-80 overflow-hidden rounded-3xl border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:h-[420px]" data-testid="footer-map-embed">
            <iframe
              title="Mapa — El Krustaceo Kaskarudo, Naupan, Zacamila, Huauchinango, Pue."
              src={MAPS_EMBED}
              className="map-noir h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>

      <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row">
        <div className="flex items-center gap-3">
          <BurgerMark className="h-8 w-8" />
          <p className="font-display text-sm tracking-wide text-white/80">
            EL KRUSTACEO <span className="text-gold">KASKARUDO</span>
          </p>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-white/40">
          Hamburguesas artesanales · Huauchinango, Pue.
        </p>
      </div>
    </div>
  </footer>
);

export default FooterLocation;
