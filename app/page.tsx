import Header from '@/components/Header';
import Hero from '@/components/Hero';
import IntegrationBadges from '@/components/IntegrationBadges';
import Problem from '@/components/Problem';
import Solution from '@/components/Solution';
import Testimonial from '@/components/Testimonial';
import Pricing from '@/components/Pricing';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <IntegrationBadges />
        <Problem />
        <Solution />
        <Testimonial />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
