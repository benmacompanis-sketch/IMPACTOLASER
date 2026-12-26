import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";

import { AppProviders } from "@/components/providers/app-providers";
import { site, socials } from "@/lib/site";
import "./globals.css";

// Ninguna fuente se precarga: durante la intro no se ve texto, así que pueden
// cargar tapadas por el overlay en vez de pelearle el ancho de banda al logo,
// que sí se ve. Con display:swap el texto aparece igual si alguna llega tarde.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: false,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  preload: false,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  // Sólo se usa en etiquetas chicas ("PASO 01", numeritos), nunca en lo primero
  // que se ve. Sin preload deja de competir por el ancho de banda del arranque
  // en celulares: son ~22KB menos peleando con el CSS y el HTML.
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#04060d",
  width: "device-width",
  initialScale: 1,
};

// Marca + servicio + zona: lo que alguien escribe en Google para encontrarnos.
const title = `${site.name} | Limpieza láser en Buenos Aires`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "limpieza laser",
    "limpieza laser",
    "restauración laser",
    "remover óxido",
    "remover pintura",
    "limpieza sin químicos",
    "limpieza de fachadas",
    "restauración de monumentos",
    "limpieza industrial",
    "ablación laser",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  applicationName: site.name,
  category: "technology",
  alternates: { canonical: "/" },
  // La imagen para compartir es src/app/opengraph-image.jpg: Next la toma
  // sola por el nombre y la usa también para X (twitter:image). Se regenera
  // con scripts/make-og-image.mjs. Antes era un SVG, que WhatsApp y Facebook
  // no muestran.
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: site.url,
    siteName: site.name,
    title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // Verificación de propiedad en Google Search Console. Si no hay código
  // cargado, Next simplemente no emite la etiqueta.
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || site.googleVerification || undefined,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    // De acá toma Google el nombre que muestra arriba del resultado. Sin este
    // bloque mostraba "Vercel", el dueño del dominio.
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      alternateName: ["Impacto Láser", "Impacto Laser"],
      url: `${site.url}/`,
      inLanguage: "es-AR",
      publisher: { "@id": `${site.url}/#negocio` },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${site.url}/#negocio`,
      name: site.name,
      alternateName: "Impacto Laser",
      description: site.description,
      url: `${site.url}/`,
      email: site.email,
      telephone: site.phone,
      image: `${site.url}/logo.jpg`,
      logo: `${site.url}/logo.jpg`,
      slogan: site.slogan,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Buenos Aires",
        addressCountry: "AR",
      },
      areaServed: "AR",
      // Le confirma a Google que esas cuentas son del mismo negocio.
      sameAs: socials.filter((s) => !s.soon).map((s) => s.href),
      knowsAbout: [
        "Limpieza láser",
        "Restauración de patrimonio",
        "Remoción de óxido y pintura",
        "Limpieza de fachadas",
        "Ablación láser industrial",
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* El logo ES la intro: si llega tarde, la animación corre sin él. Sin
            esta línea el navegador lo descubría recién al parsear el componente
            y competía con todo el JavaScript, llegando último (2.7s en una
            prueba con 4G flojo). Declarado acá arriba, el preload scanner lo ve
            apenas empieza a leer el documento y lo baja con prioridad alta. */}
        {/* eslint-disable-next-line @next/next/no-head-element */}
        <link
          rel="preload"
          as="image"
          href="/logo-transparent.webp"
          type="image/webp"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
