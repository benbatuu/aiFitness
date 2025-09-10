import { ModernHeader } from "@/components/modern-header"
import { HeroSectionNew } from "@/components/hero-section-new"
import { FeaturesSection } from "@/components/features-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { SuccessStoriesSection } from "@/components/success-stories-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { PricingSection } from "@/components/pricing-section"
import { FAQSection } from "@/components/faq-section"
import { DownloadSection } from "@/components/download-section"
import { FooterSection } from "@/components/footer-section"
import { ScrollRestore } from "@/components/scroll-restore"
import { Colors } from "@/constants/Colors"

export default async function Home({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  
  return (
    <div className="min-h-screen">
      <ScrollRestore />
      <ModernHeader locale={locale} />
      <HeroSectionNew />
      <FeaturesSection />
      <HowItWorksSection />
      <SuccessStoriesSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <DownloadSection />
      <FooterSection />
    </div>
  )
}
