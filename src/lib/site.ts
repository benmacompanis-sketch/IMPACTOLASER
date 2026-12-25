/**
 * Global site configuration — brand identity, navigation and contact.
 * Editing copy here propagates across the whole experience.
 */

export const site = {
  name: "IMPACTO LASER",
  brand: {
    impacto: "IMPACTO",
    laser: "LASER",
  },
  slogan: "Limpieza y restauración sin dañar superficies",
  description:
    "Limpieza laser de alta precisión: removemos pintura, óxido, grasa y contaminantes sin agua, sin químicos y sin abrasivos. Tecnología industrial que respeta la superficie original.",
  // Cambiar a "https://impactolaser.com" solo si se compra ese dominio.
  url: "https://impactolaser.vercel.app",
  // WhatsApp / teléfono: +54 9 11 5876-1471 (formato internacional para wa.me)
  whatsapp: "5491158761471",
  whatsappDisplay: "+54 11 5876-1471",
  phone: "+5491158761471",
  phoneDisplay: "11 5876-1471",
  email: "impactolaser.arg@gmail.com",
  location: "Buenos Aires · Argentina",
  /**
   * Código de verificación de Google Search Console (método "Etiqueta HTML").
   * Search Console entrega algo como:
   *   <meta name="google-site-verification" content="AbC123..." />
   * Acá va SÓLO el valor de content, sin la etiqueta.
   * También se puede definir NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION en Vercel,
   * que tiene prioridad sobre este valor.
   */
  googleVerification: "H2qgV2Or8utfae2H4HFJdiJIIulQTThvaZYLrBZAxgw",
} as const;

export type SocialKey = "instagram" | "tiktok" | "youtube" | "facebook";

export type Social = {
  key: SocialKey;
  label: string;
  handle: string;
  href: string;
  soon: boolean;
};

export const socials: Social[] = [
  {
    key: "instagram",
    label: "Instagram",
    handle: "@impactolaser.arg",
    href: "https://www.instagram.com/impactolaser.arg/",
    soon: false,
  },
  {
    key: "tiktok",
    label: "TikTok",
    handle: "Próximamente",
    href: "",
    soon: true,
  },
  {
    key: "youtube",
    label: "YouTube",
    handle: "Próximamente",
    href: "",
    soon: true,
  },
  {
    key: "facebook",
    label: "Facebook",
    handle: "Impacto Laser",
    href: "https://www.facebook.com/share/1VPccYpYJ1/",
    soon: false,
  },
];

export const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Tecnología", href: "#tecnologia" },
  { label: "Aplicaciones", href: "#aplicaciones" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Contacto", href: "#contacto" },
] as const;

const whatsappMessage =
  "Hola IMPACTO LASER 👋 Quisiera solicitar un presupuesto de limpieza laser.";

/** Deep link to WhatsApp prefilled with a budget-request message. */
export const presupuestoHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  whatsappMessage
)}`;

/** Plain WhatsApp chat link (no prefilled message). */
export const whatsappHref = `https://wa.me/${site.whatsapp}`;
