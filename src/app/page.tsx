import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import TrendingCountries from '@/components/TrendingCountries';
import Statistics from '@/components/Statistics';
import FastVisaService from '@/components/FastVisaService';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import FounderSection from '@/components/FounderSection';
import Blog from '@/components/Blog';

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <TrendingCountries />
      <Statistics />
      <Process />
      <Testimonials />
      <FounderSection />
      <FastVisaService />
      <Blog />
    </main>
  );
}
