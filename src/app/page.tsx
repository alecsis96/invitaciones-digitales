import type { Metadata } from "next";
import localFont from "next/font/local";
import { SherBenefits } from "@/components/sher/SherBenefits";
import { SherCategories } from "@/components/sher/SherCategories";
import { SherHeader } from "@/components/sher/SherHeader";
import { SherHero } from "@/components/sher/SherHero";
import { SherExperiences } from "@/components/sher/SherExperiences";
import { SherCelebrationMarquee } from "@/components/sher/SherCelebrationMarquee";
import { SherInvitationIncludes } from "@/components/sher/SherInvitationIncludes";
import { SherPricing } from "@/components/sher/SherPricing";
import { SherProcess } from "@/components/sher/SherProcess";
import { SherTemplateCollection } from "@/components/sher/SherTemplateCollection";
import { SherFaq } from "@/components/sher/SherFaq";
import { SherCommercialClosing } from "@/components/sher/SherCommercialClosing";
import styles from "@/components/sher/SherHome.module.css";

export const metadata: Metadata = {
  robots: { index: true, follow: true },
};

const sherSans = localFont({
  src: [{ path: "../../public/fonts/manrope-400.ttf", weight: "400" }, { path: "../../public/fonts/manrope-500.ttf", weight: "500" }, { path: "../../public/fonts/manrope-600.ttf", weight: "600" }, { path: "../../public/fonts/manrope-700.ttf", weight: "700" }],
  variable: "--font-sher-sans",
  display: "swap",
});

const sherEditorial = localFont({
  src: [{ path: "../../public/fonts/cormorant-garamond-400.ttf", weight: "400" }, { path: "../../public/fonts/cormorant-garamond-500.ttf", weight: "500" }, { path: "../../public/fonts/cormorant-garamond-600.ttf", weight: "600" }, { path: "../../public/fonts/cormorant-garamond-700.ttf", weight: "700" }],
  variable: "--font-sher-editorial",
  display: "swap",
});

export default function Page() {
  return (
    <div className={`${styles.home} ${sherSans.variable} ${sherEditorial.variable}`}>
      <SherHeader />
      <main id="main-content" tabIndex={-1}>
        <section className={styles.heroExperience} aria-labelledby="sher-hero-title">
          <SherHero />
          <SherBenefits />
        </section>
        <section className={styles.catalog} id="plantillas" aria-labelledby="catalog-title">
          <div className={styles.catalogIntro}>
            <p className={styles.eyebrow}>Nuestras plantillas</p>
            <h2 id="catalog-title">Diseños únicos para cada historia</h2>
          </div>
          <SherCategories />
        </section>
        <SherTemplateCollection />
        <SherExperiences />
        <SherInvitationIncludes />
        <SherCelebrationMarquee />
        <SherProcess />
        <SherPricing />
        <SherFaq />
        <SherCommercialClosing />
      </main>
    </div>
  );
}
