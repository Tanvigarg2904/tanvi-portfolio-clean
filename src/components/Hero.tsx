import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profileImage from '@/assets/tanvi-profile.jpg';
const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 sm:pt-24">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-hero opacity-20"></div>
      
      {/* Floating shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-primary/20 floating blur-xl"></div>
      <div className="absolute top-40 right-20 w-32 h-32 rounded-full bg-secondary/20 floating-delayed blur-xl"></div>
      <div className="absolute bottom-20 left-20 w-24 h-24 rounded-full bg-accent/20 floating blur-xl"></div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full py-8">
        {/* Profile image */}
        <div className="mb-6 sm:mb-8 animate-scale-in">
          <img 
            src={profileImage} 
            alt="Tanvi Aggarwal - Full Stack Developer" 
            className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 lg:w-44 lg:h-44 mx-auto rounded-full object-cover border-4 border-primary/30 glow-primary animate-pulse-glow shadow-lg" 
          />
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 animate-slide-up">
          <span className="block text-foreground">Hi, I'm</span>
          <span className="block text-gradient-primary font-poppins mt-2">Tanvi Aggarwal</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 sm:mb-8 animate-slide-up font-medium px-4">
          Java Backend Developer | Data Science with Machine Learning Learner | CSE Student (2023–2027)
        </p>

        <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 animate-slide-up px-4 max-w-3xl mx-auto">
          I build efficient backend systems, data-driven solutions, and user-focused applications. Driven by consistency and curiosity, I create impactful digital experiences.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-12 animate-fade-in px-4">
          <Button onClick={() => scrollToSection('projects')} className="shimmer-button bg-primary hover:bg-primary/90 text-primary-foreground px-6 sm:px-8 py-3 text-base sm:text-lg rounded-full glow-primary hover:glow-primary">
            View My Work
          </Button>
          <Button onClick={() => scrollToSection('contact')} variant="outline" className="shimmer-button border-primary text-primary hover:bg-primary hover:text-primary-foreground px-6 sm:px-8 py-3 text-base sm:text-lg rounded-full hover:glow-primary">
            Contact Me
          </Button>
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-4 sm:gap-6 mb-8 sm:mb-12 animate-fade-in">
          <a
            href="https://www.linkedin.com/in/tanvi-aggarwal22"
            target="_blank"
            rel="noopener noreferrer"
            className="shimmer-icon p-3 bg-card/50 backdrop-blur-sm rounded-full border border-primary/20 text-primary hover:text-primary-foreground hover:bg-primary/90 transition-all duration-300"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="https://github.com/Tanvigarg2904"
            target="_blank"
            rel="noopener noreferrer"
            className="shimmer-icon p-3 bg-card/50 backdrop-blur-sm rounded-full border border-primary/20 text-primary hover:text-primary-foreground hover:bg-primary/90 transition-all duration-300"
          >
            <Github size={24} />
          </a>
        </div>
        

        {/* Scroll indicator */}
        <div className="animate-bounce mt-4">
          <button onClick={() => scrollToSection('about')} className="shimmer-icon text-muted-foreground hover:text-primary transition-colors" aria-label="Scroll to about section">
            <ArrowDown size={28} className="sm:w-8 sm:h-8" />
          </button>
        </div>
      </div>
    </section>;
};
export default Hero;