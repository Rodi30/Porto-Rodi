import { Calendar, MapPin, Building2, GraduationCap } from 'lucide-react';
import { Card } from '@/components/ui/card';

const Experience = () => {
  const workExperience = [
    {
      id: 1,
      type: 'work',
      title: 'Senior Full Stack Developer',
      company: 'TechCorp Solutions',
      location: 'Jakarta, Indonesia',
      period: '2022 - Present',
      description: 'Led development of scalable web applications using React, Node.js, and cloud technologies. Managed a team of 4 developers and increased system performance by 40%.',
      achievements: [
        'Architected microservices infrastructure serving 100K+ users',
        'Implemented CI/CD pipelines reducing deployment time by 60%',
        'Mentored junior developers and conducted code reviews'
      ]
    },
    {
      id: 2,
      type: 'work',
      title: 'Frontend Developer & Video Producer',
      company: 'Creative Digital Agency',
      location: 'Bandung, Indonesia',
      period: '2020 - 2022',
      description: 'Developed responsive web applications and created compelling video content for client campaigns. Specialized in React development and video production.',
      achievements: [
        'Built 15+ responsive websites with 98% client satisfaction',
        'Produced 50+ marketing videos generating 2M+ views',
        'Reduced page load times by 45% through optimization'
      ]
    },
    {
      id: 3,
      type: 'work',
      title: 'Junior Web Developer',
      company: 'Startup Hub',
      location: 'Jakarta, Indonesia',
      period: '2019 - 2020',
      description: 'Started career developing modern web applications using JavaScript, React, and various backend technologies in a fast-paced startup environment.',
      achievements: [
        'Developed 8+ web applications from concept to deployment',
        'Collaborated with cross-functional teams on product development',
        'Learned and implemented modern development practices'
      ]
    }
  ];

  const education = [
    {
      id: 4,
      type: 'education',
      title: 'Bachelor of Computer Science',
      company: 'Universitas Budi Luhur',
      location: 'Jakarta, Indonesia',
      period: '2019 - 2025',
      description: 'Focused on software engineering, web development, and computer graphics. Graduated with honors and active in programming communities.',
      achievements: [
        'GPA: 3.7/4.0 - Magna Cum Laude',
        'Ilmu Komunikasi',
        'Broadcast Jurnalism'
      ]
    },
    {
      id: 5,
      type: 'education',
      title: 'AWS Certified Solutions Architect',
      company: 'Amazon Web Services',
      location: 'Online Certification',
      period: '2021',
      description: 'Professional certification in cloud architecture and AWS services implementation.',
      achievements: [
        'Proficient in cloud infrastructure design',
        'Expertise in scalable application deployment',
        'Knowledge of security best practices'
      ]
    }
  ];

  const allExperience = [...workExperience, ...education].sort((a, b) => {
    const yearA = parseInt(a.period.split(' - ')[0]);
    const yearB = parseInt(b.period.split(' - ')[0]);
    return yearB - yearA;
  });

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient-premium">Pengalaman & Pendidikan</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Perjalanan profesional saya melalui berbagai peran, proyek,
              dan pencapaian pendidikan yang membentuk keahlian saya dalam pengembangan web dan produksi video.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="timeline-line animate-fade-in-up" style={{ animationDelay: '0.2s' }}></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {allExperience.map((item, index) => (
                <div 
                  key={item.id} 
                  className="relative animate-fade-in-up"
                  style={{ animationDelay: `${(index + 1) * 0.1}s` }}
                >
                  {/* Timeline Dot */}
                  <div className="timeline-dot" style={{ top: '1.5rem' }}>
                    <div className="absolute inset-2 bg-background rounded-full flex items-center justify-center">
                      {item.type === 'work' ? (
                        <Building2 className="h-3 w-3 text-royal" />
                      ) : (
                        <GraduationCap className="h-3 w-3 text-gold" />
                      )}
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="ml-12">
                    <Card className="card-premium group">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-xl md:text-2xl font-bold text-gradient-premium mb-2">
                            {item.title}
                          </h3>
                          <div className="flex flex-col md:flex-row md:items-center gap-2 mb-3">
                            <div className="flex items-center text-royal font-semibold">
                              <Building2 className="h-4 w-4 mr-2" />
                              {item.company}
                            </div>
                            <div className="flex items-center text-muted-foreground">
                              <MapPin className="h-4 w-4 mr-2" />
                              {item.location}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center text-sm font-medium text-gradient-gold">
                          <Calendar className="h-4 w-4 mr-2" />
                          {item.period}
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {item.description}
                      </p>

                      <div className="space-y-2">
                        <h4 className="font-semibold text-foreground">Key Achievements:</h4>
                        <ul className="space-y-1">
                          {item.achievements.map((achievement, achIndex) => (
                            <li key={achIndex} className="flex items-start text-sm text-muted-foreground">
                              <div className="w-2 h-2 bg-gradient-royal rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <Card className="card-glass inline-block">
              <div className="p-6">
                <h3 className="text-xl font-bold text-gradient-premium mb-2">
                  Siap untuk Peluang Baru
                </h3>
                <p className="text-muted-foreground mb-4">
                  Saya selalu bersemangat mengerjakan proyek yang menantang dan berkolaborasi dengan tim yang luar biasa.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a 
                    href="#contact"
                    className="btn-royal inline-flex items-center justify-center"
                  >
                    Let's Work Together
                  </a>
                  <a 
                    href="/Portofolio-Rodi.pdf"
                    download
                    className="btn-gold inline-flex items-center justify-center"
                  >
                    Download Resume
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;