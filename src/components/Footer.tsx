import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-primary/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            © 2025 Tanvi Aggarwal | Designed with creativity and intelligence
            <Heart size={16} className="text-accent animate-pulse" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;