import { Download, Mail, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profilePhoto from '@/assets/profile-photo.jpg';

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-accent/30 to-royal/10"></div>
      <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-royal rounded-full blur-3xl opacity-20 animate-float"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-gold rounded-full blur-3xl opacity-15 animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="container mx-auto p-24 px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Profile Photo */}
          <div className="mb-8 animate-fade-in-up">
            <div className="relative inline-block">
              <div className="w-40 h-40 md:w-48 md:h-48 mx-auto rounded-full overflow-hidden border-4 border-gradient-premium shadow-royal animate-glow">
                <img
                  src={profilePhoto}
                  alt="Profile Photo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-gold rounded-full flex items-center justify-center animate-pulse">
                <div className="w-3 h-3 bg-success rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Main Heading */}
          <div className="mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
              <span className="text-foreground">Hi, nama Saya </span>
              <span className="text-gradient-premium">Rodiallah Ihsan</span>
            </h1>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gradient-royal mb-4">
              Creative Web Developer | Videographer | Problem Solver
            </h2>
          </div>

          {/* Description */}
          <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Bersemangat menciptakan pengalaman digital yang luar biasa melalui pengembangan web yang inovatif
              dan penceritaan visual yang memikat. Saya mewujudkan ide menjadi kenyataan dengan teknologi modern dan visi kreatif.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Button 
              onClick={scrollToAbout}
              className="btn-premium group"
            >
              <span>Lihat CV Saya</span>
              <Download className="ml-2 h-5 w-5 group-hover:translate-y-0.5 transition-transform" />
            </Button>
            <Button 
              onClick={scrollToContact}
              className="btn-glass"
            >
              <Mail className="mr-2 h-5 w-5" />
              <span>Hubungi Saya</span>
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <button 
              onClick={scrollToAbout}
              className="inline-flex flex-col items-center text-muted-foreground hover:text-royal transition-colors group"
            >
              <span className="text-sm font-medium mb-2">Scroll to explore</span>
              <ArrowDown className="h-6 w-6 animate-bounce group-hover:text-royal" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;