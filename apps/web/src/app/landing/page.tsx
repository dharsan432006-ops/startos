import { HeroSection } from '@/components/landing/hero-section'
import { FeaturesSection } from '@/components/landing/features-section'
import { StatsSection } from '@/components/landing/stats-section'
import { MarqueeSection } from '@/components/landing/marquee-section'
import { ProblemSolutionSection } from '@/components/landing/problem-solution-section'
import { TestimonialsSection } from '@/components/landing/testimonials-section'
import { PricingSection } from '@/components/landing/pricing-section'
import { FAQSection } from '@/components/landing/faq-section'
import { FooterSection } from '@/components/landing/footer-section'

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <ProblemSolutionSection />
      <StatsSection />
      <FeaturesSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <FooterSection />
    </>
  )
}
