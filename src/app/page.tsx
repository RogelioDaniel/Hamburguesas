import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { StatsSection } from "@/components/site/stats-section";
import { Manifesto } from "@/components/site/manifesto";
import { MenuSection } from "@/components/site/menu-section";
import { Ingredients } from "@/components/site/ingredients";
import { ComboBuilder } from "@/components/site/combo-builder";
import { PromosSection } from "@/components/site/promos-section";
import { Locations } from "@/components/site/locations";
import { Reservation } from "@/components/site/reservation";
import { Testimonials } from "@/components/site/testimonials";
import { GallerySection } from "@/components/site/gallery-section";
import { OrderTracker } from "@/components/site/order-tracker";
import { FAQSection } from "@/components/site/faq-section";
import { LoyaltySection } from "@/components/site/loyalty-section";
import { Newsletter } from "@/components/site/newsletter";
import { Footer } from "@/components/site/footer";
import { CartSheet } from "@/components/site/cart-sheet";
import { BackToTop } from "@/components/site/back-to-top";
import { PromoBanner } from "@/components/site/promo-banner";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { StickyCartPreview } from "@/components/site/sticky-cart-preview";
import { BurgerChapter } from "@/components/site/burger-chapter";
import { BurgerScrollGuide } from "@/components/site/burger-scroll-guide";
import { SauceNavigationTransition } from "@/components/site/sauce-navigation-transition";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <PromoBanner />
      <Navbar />
      <main className="burger-page flex-1">
        <BurgerScrollGuide />
        <Hero />
        <BurgerChapter layer="lettuce" label="Lechuga crujiente" step={1}>
          <StatsSection />
          <Manifesto />
        </BurgerChapter>
        <BurgerChapter layer="tomato" label="Jitomate de la casa" step={2}>
          <MenuSection />
        </BurgerChapter>
        <BurgerChapter layer="cheese" label="Queso fundido" step={3}>
          <Ingredients />
          <ComboBuilder />
        </BurgerChapter>
        <BurgerChapter layer="patty" label="Carne a la plancha" step={4}>
          <PromosSection />
        </BurgerChapter>
        <BurgerChapter layer="cheese" label="Queso dorado" step={5}>
          <Locations />
        </BurgerChapter>
        <BurgerChapter layer="onion" label="Cebolla morada" step={6}>
          <Reservation />
          <Testimonials />
        </BurgerChapter>
        <BurgerChapter layer="lettuce" label="Verde de la casa" step={7}>
          <GallerySection />
        </BurgerChapter>
        <BurgerChapter layer="sauce" label="Salsa especial" step={8}>
          <OrderTracker />
          <FAQSection />
          <LoyaltySection />
        </BurgerChapter>
        <BurgerChapter layer="cheese" label="Última capa" step={9}>
          <Newsletter />
        </BurgerChapter>
      </main>
      <Footer />
      <CartSheet />
      <BackToTop />
      <SauceNavigationTransition />
      <WhatsAppButton />
      <StickyCartPreview />
    </div>
  );
}
