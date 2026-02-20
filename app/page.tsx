import { AnnouncementBar } from "@/components/chekab/announcement-bar"
import { Header } from "@/components/chekab/header"
import { HeroSection } from "@/components/chekab/hero-section"
import { BrandsBar } from "@/components/chekab/brands-bar"
import { ProductsSection } from "@/components/chekab/products-section"
import { FeaturedBanner } from "@/components/chekab/featured-banner"
import { ExchangeSection } from "@/components/chekab/exchange-section"
import { QuoteSection } from "@/components/chekab/quote-section"
import { AboutSection } from "@/components/chekab/about-section"
import { TrustBadges } from "@/components/chekab/trust-badges"
import { NewsletterSection } from "@/components/chekab/newsletter-section"
import { Footer } from "@/components/chekab/footer"
import { WhatsAppButton } from "@/components/chekab/whatsapp-button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        <HeroSection />
        <BrandsBar />
        <ProductsSection />
        <FeaturedBanner />
        <ExchangeSection />
        <QuoteSection />
        <AboutSection />
        <TrustBadges />
        <NewsletterSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
