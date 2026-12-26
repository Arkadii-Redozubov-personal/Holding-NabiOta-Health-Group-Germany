import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ValuesSection } from "@/components/sections/ValuesSection";
import { PartnersCareerSection } from "@/components/sections/PartnersCareerSection";
import { HomeFaqSection } from "@/components/sections/HomeFaqSection";
import { HomeCtaBannerSection } from "@/components/sections/HomeCtaBannerSection";
import { PlanningNoticeBanner } from "@/components/ui/PlanningNoticeBanner";
import { Container } from "@/components/layout/Container";
import { SupportedLocale } from "@/lib/i18n";

interface HomePageComponentProps {
  locale?: SupportedLocale;
}

export function HomePageComponent({ locale = "de" }: HomePageComponentProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header currentLocale={locale} />
      <main id="main-content" className="flex-1">
        <HeroSection currentLocale={locale} />
        <AboutSection currentLocale={locale} />
        <section className="bg-[#FAF8F5] py-6 sm:py-8 border-y border-[#EDE8DE]">
          <Container size="wide">
            <PlanningNoticeBanner locale={locale} variant="mixed" />
          </Container>
        </section>
        <ServicesSection currentLocale={locale} />
        <ValuesSection currentLocale={locale} />
        <PartnersCareerSection currentLocale={locale} />
        <HomeFaqSection currentLocale={locale} />
        <HomeCtaBannerSection currentLocale={locale} />
      </main>
      <Footer currentLocale={locale} />
    </div>
  );
}
