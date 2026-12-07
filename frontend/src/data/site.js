export const PHONE_DISPLAY = "776 767 7546";
export const PHONE_TEL = "tel:+527767677546";
export const WA_NUMBER = "527767677546";

export const waLink = (message) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

export const WA_DEFAULT = waLink(
  "¡Hola Krustaceo Kaskarudo! Vi su página web y me gustaría hacer un pedido..."
);

export const MAPS_ROUTE =
  "https://www.google.com/maps/dir/?api=1&destination=Naupan,+Zacamila,+73178+Huauchinango,+Pue.";
export const MAPS_EMBED =
  "https://www.google.com/maps?q=Naupan,+Zacamila,+73178+Huauchinango,+Pue.&output=embed";
export const GOOGLE_REVIEW_LINK =
  "https://www.google.com/maps/search/El+Krustaceo+Kaskarudo+Huauchinango";

export const scrollToId = (id) => {
  const el = document.querySelector(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72 });
  else el.scrollIntoView({ behavior: "smooth" });
};

export const IMAGES = {
  hero: "https://static.prod-images.emergentagent.com/jobs/f812459e-accf-4b29-9b66-99e5bbcf73ac/images/da477e54b53124395e30bfd7871d69576247513d28654deeec3d314db52e684e.jpeg",
  especial: "https://static.prod-images.emergentagent.com/jobs/f812459e-accf-4b29-9b66-99e5bbcf73ac/images/f70bec93c2a241a7211f91aacc78e1efcf3af1984f9cc7718253ca2c6a20b9b6.jpeg",
  doble: "https://static.prod-images.emergentagent.com/jobs/f812459e-accf-4b29-9b66-99e5bbcf73ac/images/8a904122c05edf95c88ace2f4713c686fae2a6d3f946061f2c0fe1a82d01cd05.jpeg",
  clasica: "https://static.prod-images.emergentagent.com/jobs/f812459e-accf-4b29-9b66-99e5bbcf73ac/images/89264fc55956da0a1934c6a33623ae2b391a6c384cc13ab5f1aedba26d6555f9.jpeg",
  ahumada: "https://static.prod-images.emergentagent.com/jobs/f812459e-accf-4b29-9b66-99e5bbcf73ac/images/450ad4d4f60564de3ebcfe8bdfcfa3cc8be4e287b2b6c8f8db1605d651ca979b.jpeg",
  papas: "https://static.prod-images.emergentagent.com/jobs/f812459e-accf-4b29-9b66-99e5bbcf73ac/images/d729e5090697c5c5607ff74a392a7f64db6e082d951be223019cbd904de5181d.jpeg",
  paquete: "https://static.prod-images.emergentagent.com/jobs/f812459e-accf-4b29-9b66-99e5bbcf73ac/images/a6602ab4fcf66bc0239a937aa55447fac5228b4a1e9ae0b9a6e87a47fb0c81f9.jpeg",
  fachada: "https://static.prod-images.emergentagent.com/jobs/f812459e-accf-4b29-9b66-99e5bbcf73ac/images/5d2f76ef6fb51e311fb9f2ccfaed065039f3926506f48e017fcba39dcf664989.jpeg"
};

export const MENU = [
  {
    id: "krustacea-especial",
    tag: "La más pedida",
    tagClass: "bg-gold/15 text-gold border-gold/40",
    name: "La Krustacea Especial",
    price: "$95",
    image: IMAGES.especial,
    featured: true,
    desc: "Doble carne de res sazonada, queso amarillo fundido, tocino crujiente, cebolla caramelizada y el aderezo secreto de la casa en pan brioche tostado.",
    wa: waLink("¡Hola Krustaceo Kaskarudo! Vi su página web y quiero pedir: La Krustacea Especial ($95).")
  },
  {
    id: "doble-kaskaruda",
    tag: "Para valientes",
    tagClass: "bg-crimson/15 text-red-300 border-crimson/40",
    name: "La Doble Kaskaruda",
    price: "$85",
    image: IMAGES.doble,
    desc: "Doble carne a la plancha, doble queso amarillo, jalapeño asado y nuestro aderezo picosito en pan brioche dorado.",
    wa: waLink("¡Hola Krustaceo Kaskarudo! Vi su página web y quiero pedir: La Doble Kaskaruda ($85).")
  },
  {
    id: "clasica-zacamila",
    tag: "Clásica",
    tagClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
    name: "La Clásica de Zacamila",
    price: "$60",
    image: IMAGES.clasica,
    desc: "La receta de siempre: carne sazonada al carbón, lechuga, jitomate, cebolla y queso americano en pan suave.",
    wa: waLink("¡Hola Krustaceo Kaskarudo! Vi su página web y quiero pedir: La Clásica de Zacamila ($60).")
  },
  {
    id: "ahumada",
    tag: "Con toque dulce",
    tagClass: "bg-flame/15 text-orange-300 border-flame/40",
    name: "La Ahumada",
    price: "$80",
    image: IMAGES.ahumada,
    desc: "Carne jugosa, tocino ahumado, piña asada y un toque de glaseado de la casa que enamora desde la primera mordida.",
    wa: waLink("¡Hola Krustaceo Kaskarudo! Vi su página web y quiero pedir: La Ahumada ($80).")
  },
  {
    id: "papas-gajos",
    tag: "El complemento",
    tagClass: "bg-yellow-500/15 text-yellow-300 border-yellow-500/40",
    name: "Papas Gajos Kaskarudos",
    price: "$45",
    image: IMAGES.papas,
    desc: "Gajos dorados y crujientes con la sal de la casa, bañados en queso y acompañados de nuestro dip secreto.",
    wa: waLink("¡Hola Krustaceo Kaskarudo! Vi su página web y quiero agregar: Papas Gajos Kaskarudos ($45).")
  },
  {
    id: "paquete-familia",
    tag: "Para compartir",
    tagClass: "bg-sky-500/15 text-sky-300 border-sky-500/40",
    name: "Paquete Familia Krustaceo",
    price: "$220",
    image: IMAGES.paquete,
    desc: "4 hamburguesas clásicas, papas gajos y refrescos bien fríos para la banda completa. La salvada de la noche perfecta.",
    wa: waLink("¡Hola Krustaceo Kaskarudo! Vi su página web y quiero pedir: Paquete Familia Krustaceo ($220).")
  }
];

export const REVIEWS = [
  {
    id: "prudencio",
    metric: "Comida: 5/5 | Servicio: 5/5",
    text: "Excelente atención y sabor inigualable. Todo llega en su punto.",
    author: "Prudencio Ayala",
    role: "Local Guide de Google",
    initials: "PA"
  },
  {
    id: "hugo",
    metric: "Clientes fieles desde hace años",
    text: "De las mejores opciones en la zona para cenar rico y bien servido.",
    author: "Hugo Aurelio Ramírez",
    role: "Reseña en Google",
    initials: "HR"
  },
  {
    id: "david",
    metric: "Ideal para pedidos grandes y reuniones",
    text: "Calidad garantizada incluso cuando pides para toda la familia o el equipo.",
    author: "David Guzmán",
    role: "Reseña en Google",
    initials: "DG"
  }
];

export const MARQUEE_ITEMS = [
  "Carne 100% fresca al momento",
  "Abiertos todos los días hasta las 12:00 a.m.",
  "5.0 estrellas en Google",
  "Entrega a domicilio en Huauchinango",
  "Pedidos desde el auto · Zacamila",
  "Pan brioche tostado",
  "4+ años de tradición"
];
