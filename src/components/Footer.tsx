import { Heart, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-gradient-gold mb-4">
                Rodiallah Ihsan
              </h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                Pengembang web kreatif dan videografer yang bersemangat
                menciptakan pengalaman digital yang luar biasa dan cerita visual yang menarik.
              </p>
            </div>

            {/* Quick Links */}
            <div className="text-center">
              <h4 className="text-lg font-semibold mb-4 text-gradient-royal">Quick Links</h4>
              <div className="space-y-2">
                <a href="#home" className="block text-primary-foreground/80 hover:text-gold transition-colors">
                  Home
                </a>
                <a href="#about" className="block text-primary-foreground/80 hover:text-gold transition-colors">
                  About
                </a>
                <a href="#portfolio" className="block text-primary-foreground/80 hover:text-gold transition-colors">
                  Portfolio
                </a>
                <a href="#contact" className="block text-primary-foreground/80 hover:text-gold transition-colors">
                  Contact
                </a>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center md:text-right">
              <h4 className="text-lg font-semibold mb-4 text-gradient-gold">Ready to Collaborate?</h4>
              <p className="text-primary-foreground/80 mb-4">
                Let's bring your ideas to life with modern technology and creative vision.
              </p>
              <a href="#contact" className="btn-gold inline-flex items-center">
                Start a Project
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-primary-foreground/20 my-8"></div>

          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center text-primary-foreground/80 mb-4 md:mb-0">
              <span>Made with</span>
              <Heart className="h-4 w-4 mx-1 text-red-400 animate-pulse" />
              <span>in Indonesia</span>
            </div>

            <div className="text-center text-primary-foreground/80 mb-4 md:mb-0">
              <span>© {currentYear} Alex Johnson. All rights reserved.</span>
            </div>

            <Button
              onClick={scrollToTop}
              className="btn-glass group"
              size="sm"
            >
              <ArrowUp className="h-4 w-4 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;