import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import WhyHireMe from '@/components/WhyHireMe';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingChatBot from '@/components/FloatingChatBot';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <WhyHireMe />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <FloatingChatBot />
    </div>
  );
};

export default Index;
