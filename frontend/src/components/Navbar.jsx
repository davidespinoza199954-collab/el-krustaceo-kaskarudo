import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu as MenuIcon, X } from "lucide-react";
import { Logo, NavLinks } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/icons";
import { WA_DEFAULT } from "@/data/site";

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <Logo onClick={() => setOpen(false)} />

          <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
            <NavLinks />
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="nav-order-whatsapp-btn"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2.5 text-sm font-bold text-ink shadow-[0_0_24px_rgba(245,158,11,0.35)] transition-all duration-300 hover:bg-golddark hover:shadow-[0_0_36px_rgba(245,158,11,0.5)] sm:px-5"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span className="hidden sm:inline">Pedir Ahora</span>
              <span className="sm:hidden">Pedir</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">🍔</span>
            </a>
            <button
              type="button"
              data-testid="nav-mobile-toggle"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-gold hover:text-gold md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-0 top-[68px] z-40 border-b border-white/10 bg-ink/95 backdrop-blur-xl md:hidden"
            data-testid="nav-mobile-drawer"
          >
            <nav className="flex flex-col gap-6 px-6 py-8" aria-label="Navegación móvil">
              <NavLinks mobile onNavigate={() => setOpen(false)} />
              <a
                href={WA_DEFAULT}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="nav-mobile-whatsapp-btn"
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-wa px-6 py-3 font-bold text-white"
              >
                <WhatsAppIcon className="h-5 w-5" /> Pedir por WhatsApp
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
