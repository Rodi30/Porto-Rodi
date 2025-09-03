import { useState } from 'react';
import { ExternalLink, Github, Play, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import projectWeb from '@/assets/project-web.jpg';
import projectVideo from '@/assets/project-video.jpg';
import projectMobile from '@/assets/project-mobile.jpg';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Web Development', 'Mobile Apps', 'Videography', 'Design'];

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'Web Development',
      description: 'Modern e-commerce solution built with React, Node.js, and MongoDB. Features include real-time inventory, payment integration, and admin dashboard.',
      image: projectWeb,
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      demoUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 2,
      title: 'Brand Documentary',
      category: 'Videography',
      description: 'A compelling brand story showcasing company culture and values. Shot in 4K with professional color grading and motion graphics.',
      image: projectVideo,
      technologies: ['Premiere Pro', 'After Effects', '4K Production'],
      demoUrl: '#',
      featured: true,
    },
    {
      id: 3,
      title: 'Fitness Tracking App',
      category: 'Mobile Apps',
      description: 'Cross-platform mobile app for fitness tracking with real-time analytics, social features, and personalized workout plans.',
      image: projectMobile,
      technologies: ['React Native', 'Firebase', 'Redux'],
      demoUrl: '#',
      githubUrl: '#',
      featured: false,
    },
    {
      id: 4,
      title: 'Portfolio Website',
      category: 'Web Development',
      description: 'Responsive portfolio website with modern design, smooth animations, and optimized performance.',
      image: projectWeb,
      technologies: ['Next.js', 'TailwindCSS', 'Framer Motion'],
      demoUrl: '#',
      githubUrl: '#',
      featured: false,
    },
    {
      id: 5,
      title: 'Product Launch Video',
      category: 'Videography',
      description: 'Dynamic product showcase video with 3D animations and engaging storytelling for tech startup launch.',
      image: projectVideo,
      technologies: ['Cinema 4D', 'After Effects', 'Premiere Pro'],
      demoUrl: '#',
      featured: false,
    },
    {
      id: 6,
      title: 'Food Delivery App',
      category: 'Mobile Apps',
      description: 'Full-stack food delivery application with real-time tracking, payment gateway, and restaurant management.',
      image: projectMobile,
      technologies: ['Flutter', 'Node.js', 'PostgreSQL'],
      demoUrl: '#',
      githubUrl: '#',
      featured: true,
    },
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const featuredProjects = projects.filter(project => project.featured);

  return (
    <section id="portfolio" className="py-20 bg-accent/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient-premium">Portofolio Projek</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Jelajahi proyek terbaru saya yang menampilkan kreativitas, keahlian teknis, dan gairah untuk pengalaman digital yang luar biasa.
            </p>
          </div>

          {/* Featured Projects */}
          <div className="mb-16 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gradient-royal">
              Proyek Unggulan
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <Card key={project.id} className="card-premium group overflow-hidden">
                  <div className="relative overflow-hidden rounded-xl mb-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-premium opacity-0 group-hover:opacity-80 transition-opacity duration-300 flex items-center justify-center">
                      <div className="flex space-x-4">
                        <Button size="sm" className="btn-glass">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                        {project.githubUrl && (
                          <Button size="sm" className="btn-glass">
                            <Github className="h-4 w-4" />
                          </Button>
                        )}
                        {project.category === 'Videography' && (
                          <Button size="sm" className="btn-glass">
                            <Play className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-2">
                    <h4 className="text-xl font-bold mb-2 text-gradient-premium">{project.title}</h4>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-gradient-royal text-royal-foreground text-xs font-medium rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Project Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Filter className="h-5 w-5 text-muted-foreground mt-2" />
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setActiveFilter(category)}
                variant={activeFilter === category ? "default" : "outline"}
                className={`rounded-full ${
                  activeFilter === category 
                    ? 'btn-royal' 
                    : 'border-border hover:border-royal hover:text-royal'
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* All Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            {filteredProjects.map((project, index) => (
              <Card key={project.id} className="card-premium group overflow-hidden">
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-premium opacity-0 group-hover:opacity-80 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex space-x-4">
                      <Button size="sm" className="btn-glass">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                      {project.githubUrl && (
                        <Button size="sm" className="btn-glass">
                          <Github className="h-4 w-4" />
                        </Button>
                      )}
                      {project.category === 'Videography' && (
                        <Button size="sm" className="btn-glass">
                          <Play className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="p-2">
                  <h4 className="text-lg font-bold mb-2 text-gradient-premium">{project.title}</h4>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-gradient-gold text-gold-foreground text-xs font-medium rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;