import { nocheDeLuzDemo } from "@/lib/sher/noche-de-luz";

export const nocheDeLuzTemplate = {
  id: "inst-nav-01",
  slug: "noche-de-luz",
  category: "institucionales",
  name: "Noche de Luz",
  description: "Una invitación navideña con un sobre interactivo, música instrumental, nieve, destellos dorados y un regalo al final del recorrido.",
  cover: nocheDeLuzDemo.cover,
  coverAlt: "Portada navideña de Noche de Luz con un sobre y ramas de pino",
  coverUnoptimized: true,
  route: "/plantillas/institucionales/noche-de-luz",
  available: nocheDeLuzDemo.enabled,
} as const;

export const invitationCatalog = [
  {
    id: "xv-01",
    slug: "elegancia-contemporanea",
    category: "xv",
    name: "Elegancia Contemporánea",
    description: "Una propuesta cálida y atemporal con detalles suaves y una narrativa elegante.",
    cover: "/images/xv-01/ana/ana-sofia-03.webp",
    coverAlt: "Ana Sofía con vestido rosa en un entorno editorial al atardecer",
    route: "/plantillas/xv/elegancia-contemporanea",
    available: true,
  },
  {
    id: "xv-02",
    slug: "glam-nocturna",
    category: "xv",
    name: "Glam Nocturna",
    description: "Una experiencia nocturna y cinematográfica con contraste profundo y energía glam.",
    cover: "/images/xv-02/camila/camila-azul-01.webp",
    coverAlt: "Camila con vestido azul en una escena nocturna elegante",
    route: "/plantillas/xv/glam-nocturna",
    available: true,
  },
  {
    id: "xv-03",
    slug: "jardin-editorial",
    category: "xv",
    name: "Jardín Editorial",
    description: "Un recorrido editorial entre jardines, texturas orgánicas y una celebración luminosa.",
    cover: "/images/xv-03/raquel/raquel-verde-03.webp",
    coverAlt: "Raquel con vestido verde esmeralda en un jardín editorial",
    route: "/plantillas/xv/jardin-editorial",
    available: true,
  },
  {
    id: "infantil-01",
    slug: "pequena-aventura-dino",
    category: "infantiles",
    name: "Mi Pequeña Aventura Dino",
    description: "Una invitación infantil de dinosaurios con una apertura interactiva y una celebración llena de aventura.",
    cover: "/images/infantil-01/photos/baby-birthday.webp",
    coverAlt: "Mateo junto a su pastel de primer cumpleaños",
    route: "/plantillas/infantil/pequena-aventura-dino",
    available: true,
  },
  {
    id: "boda-01",
    slug: "romance-editorial",
    category: "bodas",
    name: "Romance Editorial",
    description: "Una invitación de boda cálida y editorial, con detalles de lino y una narrativa romántica.",
    cover: "/images/boda-01/sofia-daniel/sofia-daniel-hero.jpg",
    coverAlt: "Sofía y Daniel en un jardín italiano al atardecer el día de su boda",
    route: "/plantillas/boda/romance-editorial",
    available: true,
  },
  nocheDeLuzTemplate,
] as const;

export type CatalogCategory = {
  id: string;
  label: string;
  available: boolean;
  cover?: string;
  coverAlt?: string;
  coverObjectPosition?: string;
  href?: string;
};

export const catalogCategories = [
  {
    id: "xv",
    label: "XV años",
    available: true,
    cover: "/images/xv-01/ana/ana-sofia-02.webp",
    coverAlt: "Ana Sofía con vestido rosa en una escalera al atardecer",
  },
  {
    id: "infantiles",
    label: "Infantiles",
    available: true,
    href: "#template-infantil-01",
    cover: "/images/infantil-01/photos/baby-birthday.webp",
    coverAlt: "Mateo junto a su pastel de primer cumpleaños",
  },
  {
    id: "bodas",
    label: "Bodas",
    available: true,
    href: "#template-boda-01",
    cover: "/images/sher/categories/bodas.jpg",
    coverAlt: "Pareja de boda con ramo en una celebración al aire libre",
  },
  ...(nocheDeLuzDemo.enabled ? [{
    id: "institucionales",
    label: "Institucionales",
    available: true,
    href: "#template-inst-nav-01",
    cover: "/images/sher/categories/institucionales-ceremonia-de-reconocimiento.webp",
    coverAlt: "Dos personas reciben un reconocimiento durante una ceremonia institucional",
    coverObjectPosition: "center 35%",
  }] as const : []),
] as const satisfies readonly CatalogCategory[];
