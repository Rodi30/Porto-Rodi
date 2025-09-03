import { Download, MapPin, Calendar, Coffee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const About = () => {
  const stats = [
    { icon: Coffee, label: 'Projects Completed', value: '50+' },
    { icon: Calendar, label: 'Years Experience', value: '5+' },
    { icon: MapPin, label: 'Happy Clients', value: '30+' },
  ];

  return (
    <section id="about" className="py-20 bg-accent/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient-premium">Tentang Saya</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Pelajari lebih lanjut tentang perjalanan, keterampilan, dan hasrat saya dalam menciptakan pengalaman digital yang menakjubkan.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl md:text-3xl font-bold text-gradient-royal mb-6">
                Mengubah Ide Menjadi Realitas Digital
              </h3>
              
              <div className="space-y-4 text-lg text-muted-foreground mb-8">
                <p>
                  Halo! Saya Rodiallah Ihsan, seorang pengembang web dan videografer yang bersemangat dan berbasis
                  di Jakarta, Indonesia. Dengan pengalaman lebih dari 5 tahun di industri kreatif digital,
                  saya memiliki spesialisasi dalam membangun aplikasi web modern yang responsif
                  dan menciptakan konten visual yang menarik.
                </p>
                
                <p>
                  Perjalanan saya dimulai dengan rasa ingin tahu tentang cara kerja web, yang kemudian berkembang
                  menjadi hasrat mendalam untuk menciptakan solusi digital yang berpusat pada pengguna.
                  Saya percaya pada kekuatan kode yang bersih, desain yang indah, dan pengalaman penggunayang lancar.
                </p>
                
                <p>
                  Saat saya tidak sedang membuat kode atau berada di belakang kamera,
                  Anda akan menemukan saya menjelajahi teknologi baru, berkontribusi pada proyek sumber terbuka,
                  atau berbagi pengetahuan dengan komunitas pengembang.
                </p>
              </div>

              <Button className="btn-premium">
                <Download className="mr-2 h-5 w-5" />
                Download Resume PDF
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {stats.map((stat, index) => (
                <Card key={index} className="card-premium group">
                  <div className="flex items-center space-x-4">
                    <div className="p-4 bg-gradient-royal rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <stat.icon className="h-8 w-8 text-royal-foreground" />
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-gradient-premium">{stat.value}</div>
                      <div className="text-muted-foreground font-medium">{stat.label}</div>
                    </div>
                  </div>
                </Card>
              ))}
              
              {/* Quote Card */}
              <Card className="card-glass border-l-4 border-l-gold">
                <div className="p-2">
                  <blockquote className="text-lg italic text-muted-foreground">
                    "Good design is obvious. Great design is transparent."
                  </blockquote>
                  <cite className="text-sm text-gradient-gold font-semibold mt-2 block">
                    — Joe Sparano
                  </cite>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;