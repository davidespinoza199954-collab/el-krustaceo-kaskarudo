# PRD — El Krustaceo Kaskarudo (Landing Page de Conversión)

## Problema original
Hamburguesería en Huauchinango, Pue. (Zacamila) sin sitio web. Se requiere una landing page móvil-first orientada 100% a conversión por WhatsApp, con: sticky navbar, hero con prueba social (5.0 Google, +4 años), barra de conveniencia (3 modalidades de servicio), menú visual en tarjetas (no PDF), reseñas estilo Google, historia de marca, cierre con ubicación/horarios/teléfono/mapa, y botón flotante de WhatsApp con mensaje prellenado.

## Decisiones confirmadas por el usuario
- Menú: creado con productos típicos y precios de referencia editables.
- WhatsApp: +52 776 767 7546.
- Fotos: generadas con IA como reemplazo temporal hasta que el cliente suba fotos reales.

## Arquitectura
- Frontend: React 19 (CRA + craco) en /app/frontend, Tailwind, framer-motion 11, lenis (scroll con inercia), lucide-react.
- Single page: App.js compone Navbar → Hero → ConvenienceBar → Marquee → MenuSection → Reviews → Story → FooterLocation → FloatingWhatsApp, envuelto en ErrorBoundary.
- Sin backend requerido (CTAs = enlaces wa.me / tel: / Google Maps). Template FastAPI/Mongo intacto sin uso.
- Datos de contenido centralizados en src/data/site.js (menú, reseñas, links, imágenes).
- Logo propio SVG (BurgerMark) + favicon.svg.

## Diseño
- Noir carbón #0B0C10 + oro mostaza #F59E0B + rojo #E11D48 (guía: /app/design_guidelines.json).
- Tipografía: Anton (display), DM Sans (cuerpo), JetBrains Mono (etiquetas/precios).
- Hero cinético: revelado enmascarado línea por línea, parallax en la foto, chips flotantes.
- Marquee editorial lento, bento de menú con tarjeta destacada, mapa con filtro noir.

## Implementado (2026-12-07)
- Navbar sticky glass con CTA WhatsApp + drawer móvil.
- Hero con micro-prueba social, H1 animado, 2 CTAs, estado "Abierto hasta 12:00 a.m.".
- Barra de conveniencia: Consumo en lugar / Auto / Domicilio.
- Menú: 6 tarjetas (Krustacea Especial $95, Doble Kaskaruda $85, Clásica $60, Ahumada $80, Papas Gajos $45, Paquete Familia $220 — precios de referencia) con botón WhatsApp por producto.
- Reseñas: sello 5.0 + 3 tarjetas Google (Prudencio Ayala, Hugo Aurelio Ramírez, David Guzmán) + micro-CTA a Google.
- Historia con foto de fachada nocturna y stats.
- Footer con dirección, horario, teléfono clicable, 3 botones finales y mapa embed de Naupan, Zacamila.
- Botón flotante "Pide aquí" con mensaje prellenado exacto del brief.

## Verificación
- webpack compila sin errores; overflow-x False en 1440 y 390.
- Capturas: hero desktop, menú, reseñas, footer, móvil superior (copy + CTAs en primer viewport).

## Pendientes / Backlog
- P0: Reemplazar las 5 fotos IA restantes (Doble, Clásica, Ahumada, Papas, fachada historia) por fotos reales cuando el cliente las suba; corregir precios reales del menú. 3 fotos reales ya integradas (hero con mural, plancha panes de colores, empaques para llevar).
- P1: Agregar la URL en el perfil de Google Business (acción externa del dueño).
- P1: Enlace real de "Déjanos tu opinión" (link directo de reseña de Google cuando exista).
- P2: Panel simple para editar menú/horarios, horario dinámico por día.
