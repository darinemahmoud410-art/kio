import FeaturesSection from '@/components/features/landing/FeaturesSection';
import ComparisonSection from '@/components/features/landing/ComparisonSection';
import HeroSection from '@/components/features/landing/HeroSection';
import HowItWorksSection from '@/components/features/landing/HowItWorksSection';
import FaqSection from '@/components/features/landing/FaqSection';
import CTASection from '@/components/features/landing/CTASection';
import PricingSection from '@/components/features/landing/PricingSection';

export default function HomePage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center overflow-x-hidden overflow-y-visible">

      <HeroSection />

      <div id="features" className="w-full scroll-mt-28"><FeaturesSection /></div>
      <div id="comparison" className="w-full scroll-mt-28"><ComparisonSection /></div>
      <div id="how-it-works" className="w-full scroll-mt-28"><HowItWorksSection /></div>
      <div id="pricing" className="w-full scroll-mt-28"><PricingSection /></div>
      <div id="faq" className="w-full scroll-mt-28"><FaqSection /></div>
      <div id="contact" className="w-full scroll-mt-28"><CTASection /></div>

    </main>
  );
}
