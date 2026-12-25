"use client";

import { memo, useCallback, useState } from "react";

import { Intro } from "@/components/sections/intro";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Technology } from "@/components/sections/technology";
import { WhatWeRemove } from "@/components/sections/what-we-remove";
import { Surfaces } from "@/components/sections/surfaces";
import { Applications } from "@/components/sections/applications";
import { Comparison } from "@/components/sections/comparison";
import { Stats } from "@/components/sections/stats";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { WhatsappCtaBand } from "@/components/sections/whatsapp-cta-band";
import { WhatsappFloat } from "@/components/shared/whatsapp-float";

/**
 * Todo lo que va debajo del hero. Va memoizado porque no depende de `started`:
 * sin esto, al terminar la intro React recalculaba las 12 secciones justo
 * mientras se disolvía el logo y entraba el hero, y se notaba como una traba.
 */
const Sections = memo(function Sections() {
  return (
    <>
      <Technology />
      <WhatWeRemove />
      <Surfaces />
      <Applications />
      <WhatsappCtaBand />
      <Comparison />
      <Stats />
      <Process />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
});

export default function Home() {
  const [started, setStarted] = useState(false);
  const handleStart = useCallback(() => setStarted(true), []);

  return (
    <>
      <Intro onComplete={handleStart} />

      <Navbar started={started} />

      <main className="relative">
        <Hero started={started} />
        <Sections />
      </main>

      <Footer />

      <WhatsappFloat active={started} />
    </>
  );
}
