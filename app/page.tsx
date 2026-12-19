import { Hero } from "@/components/sections/Hero";
import { Tagline } from "@/components/sections/Tagline";
import { Mission } from "@/components/sections/Mission";
import { Services } from "@/components/sections/Services";
import { Team } from "@/components/sections/Team";
import { WhatElse } from "@/components/sections/WhatElse";
import { JoinUs } from "@/components/sections/JoinUs";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/Marquee";
import { HomeMenu } from "@/components/HomeMenu";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/seo";
import { organizationData } from "@/lib/structured-data";

export const metadata = { alternates: { canonical: SITE_URL } };

export default function Home() {
  return (
    <>
      <JsonLd data={organizationData()} />
      <HomeMenu />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Tagline />
        <Mission />
        <Services />
        <Marquee />
        <Team />
        <WhatElse />
        <JoinUs />
      </main>
      <Footer />
    </>
  );
}
