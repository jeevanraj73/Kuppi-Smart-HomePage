import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Impact from '@/components/Impact';
import Solutions from '@/components/Solutions';
import Features from '@/components/Features';
import Sustainability from '@/components/Sustainability';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Impact />
        <Solutions />
        <Features />
        <Sustainability />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
