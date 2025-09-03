import { Code2, Palette, Database, Smartphone, Video, Globe, Layers, Zap } from 'lucide-react';
import { Card } from '@/components/ui/card';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: 'Frontend Development',
      color: 'royal',
      skills: [
        { name: 'React & Next.js', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'TailwindCSS', level: 95 },
        { name: 'JavaScript (ES6+)', level: 92 },
      ]
    },
    {
      icon: Database,
      title: 'Backend Development',
      color: 'gold',
      skills: [
        { name: 'Node.js & Express', level: 85 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'MongoDB', level: 82 },
        { name: 'REST & GraphQL APIs', level: 88 },
      ]
    },
    {
      icon: Palette,
      title: 'Design & UI/UX',
      color: 'royal',
      skills: [
        { name: 'Figma', level: 90 },
        { name: 'Adobe Creative Suite', level: 85 },
        { name: 'UI/UX Design', level: 88 },
        { name: 'Responsive Design', level: 95 },
      ]
    },
    {
      icon: Video,
      title: 'Video Production',
      color: 'gold',
      skills: [
        { name: 'Video Editing', level: 92 },
        { name: 'Motion Graphics', level: 85 },
        { name: 'Color Grading', level: 80 },
        { name: 'Audio Production', level: 78 },
      ]
    },
  ];

  const tools = [
    { icon: Globe, name: 'Web Technologies', items: ['HTML5', 'CSS3', 'JavaScript', 'PWA'] },
    { icon: Layers, name: 'Frameworks', items: ['React', 'Next.js', 'Express', 'NestJS'] },
    { icon: Database, name: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase'] },
    { icon: Zap, name: 'Tools & Others', items: ['Git', 'Docker', 'AWS', 'Vercel'] },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient-premium">Keterampilan & Keahlian</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive overview of my technical skills and creative abilities 
              developed through years of hands-on experience.
            </p>
          </div>

          {/* Skills Categories */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, index) => (
              <Card 
                key={index} 
                className="card-premium group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="animate-fade-in-up">
                  <div className="flex items-center mb-6">
                    <div className={`p-3 bg-gradient-${category.color} rounded-xl mr-4 group-hover:scale-110 transition-transform duration-300`}>
                      <category.icon className={`h-6 w-6 text-${category.color}-foreground`} />
                    </div>
                    <h3 className="text-xl font-bold text-gradient-premium">{category.title}</h3>
                  </div>

                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-foreground">{skill.name}</span>
                          <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                        <div className="skill-bar">
                          <div 
                            className="skill-progress"
                            style={{ 
                              width: `${skill.level}%`,
                              animationDelay: `${(index * 4 + skillIndex) * 0.2}s`
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Tools & Technologies */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gradient-royal">
              Alat & Teknologi
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {tools.map((tool, index) => (
                <Card key={index} className="card-glass text-center group hover:bg-white/10">
                  <tool.icon className="h-12 w-12 mx-auto mb-4 text-gradient-premium group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="font-bold text-lg mb-3 text-foreground">{tool.name}</h4>
                  <div className="space-y-1">
                    {tool.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="text-sm text-muted-foreground">
                        {item}
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;