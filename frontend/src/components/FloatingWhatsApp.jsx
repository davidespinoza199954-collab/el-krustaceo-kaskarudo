import { motion } from "framer-motion";
import { WhatsAppIcon } from "@/components/icons";
import { WA_DEFAULT } from "@/data/site";

export const FloatingWhatsApp = () => (
  <motion.a
    href={WA_DEFAULT}
    target="_blank"
    rel="noopener noreferrer"
    data-testid="floating-whatsapp-btn"
    aria-label="Pide aquí por WhatsApp"
    initial={{ opacity: 0, scale: 0.6, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ delay: 1.6, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    whileHover={{ scale: 1.06 }}
    whileTap={{ scale: 0.94 }}
    className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2.5 rounded-full bg-wa px-5 py-3.5 font-bold text-white shadow-[0_12px_40px_rgba(37,211,102,0.5)]"
  >
    <span className="absolute inset-0 -z-10 animate-ping-slow rounded-full bg-wa/60" aria-hidden="true" />
    <WhatsAppIcon className="h-5 w-5" />
    Pide aquí
  </motion.a>
);

export default FloatingWhatsApp;
