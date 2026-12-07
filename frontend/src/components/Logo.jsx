import { BurgerMark } from "@/components/icons";
import { scrollToId } from "@/data/site";

export const Logo = ({ onClick }) => {
  const handle = (e) => {
    e.preventDefault();
    if (onClick) onClick();
    else if (window.__lenis) window.__lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <a
      href="#"
      onClick={handle}
      data-testid="logo-home-link"
      className="group flex items-center gap-2.5"
      aria-label="El Krustaceo Kaskarudo — inicio"
    >
      <BurgerMark className="h-10 w-10 transition-transform duration-300 group-hover:rotate-6" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-gold text-base tracking-wide">EL KRUSTACEO</span>
        <span className="font-mono text-[10px] tracking-[0.32em] text-white/70 mt-0.5">KASKARUDO</span>
      </span>
    </a>
  );
};

export const NAV_LINKS = [
  { label: "Menú", href: "#menu" },
  { label: "Reseñas", href: "#resenas" },
  { label: "Ubicación", href: "#ubicacion" }
];

export const NavLinks = ({ onNavigate, mobile = false }) => (
  <>
    {NAV_LINKS.map((link) => (
      <a
        key={link.href}
        href={link.href}
        data-testid={`nav-link-${link.href.replace("#", "")}`}
        onClick={(e) => {
          e.preventDefault();
          scrollToId(link.href);
          if (onNavigate) onNavigate();
        }}
        className={
          mobile
            ? "font-display text-3xl uppercase tracking-wide text-white/90 hover:text-gold transition-colors duration-300"
            : "text-sm font-medium text-white/75 hover:text-gold transition-colors duration-300"
        }
      >
        {link.label}
      </a>
    ))}
  </>
);
