import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { CtaButton } from "@/components/shared/cta-button";
import { WhatsappIcon } from "@/components/brand/social-icons";
import { presupuestoHref } from "@/lib/site";

/**
 * Página que ve quien ya pidió presupuesto por WhatsApp. Google Ads cuenta cada
 * visita a esta dirección como un pedido, así que no hay que enlazarla desde
 * ningún otro lado ni ponerla en el sitemap.
 */
export const metadata = {
  title: "Gracias por escribirnos",
  description: "Seguimos la conversación por WhatsApp.",
  alternates: { canonical: "/gracias" },
  robots: { index: false, follow: false },
};

export default function GraciasPage() {
  return (
    <main className="relative z-10 mx-auto flex min-h-[100svh] max-w-xl flex-col items-center justify-center px-6 py-24 text-center">
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
        ¡Gracias por escribirnos!
      </h1>
      <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
        Seguimos por WhatsApp. Si podés, mandanos una foto de la superficie y contanos en qué
        zona está: así te asesoramos mejor.
      </p>
      <CtaButton href={presupuestoHref} size="lg" className="mt-9">
        <WhatsappIcon className="size-5" />
        Abrir WhatsApp
      </CtaButton>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-laser-200"
      >
        <ArrowLeft className="size-4" /> Volver al inicio
      </Link>
    </main>
  );
}
