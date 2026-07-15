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

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <PromoBanner />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <StatsSection />
        <Manifesto />
        <MenuSection />
        <Ingredients />
        <ComboBuilder />
        <PromosSection />
        <Locations />
        <Reservation />
        <Testimonials />
        <GallerySection />
        <OrderTracker />
        <FAQSection />
        <LoyaltySection />
        <Newsletter />
      </main>
      <Footer />
      <CartSheet />
      <BackToTop />
      <WhatsAppButton />
      <StickyCartPreview />
    </div>
  );
}
