import { useState } from 'react';
import { ExternalLink, Github, X, Calendar, Code, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import ProjectRecommender from './ProjectRecommender';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Website',
      category: 'Full-Stack',
      description: 'A modern, responsive e-commerce platform built with MERN stack',
      fullDescription: 'A comprehensive e-commerce solution featuring user authentication, product catalog, shopping cart, payment integration, and admin dashboard. Built with React.js frontend, Node.js/Express.js backend, and MongoDB database. Includes features like product search, filtering, user reviews, and order management.',
      image: '/placeholder.svg',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Stripe API', 'JWT'],
      status: 'completed',
      githubUrl: 'https://github.com/tanvi-aggarwal/ecommerce-website',
      liveUrl: 'https://tanvi-ecommerce.vercel.app',
      year: '2024'
    },
    {
      id: 2,
      title: 'Banking System Website',
      category: 'Full-Stack',
      description: 'Secure banking application with transaction simulation',
      fullDescription: 'A sophisticated banking system simulator with secure authentication, account management, transaction processing, and financial analytics. Features include multi-factor authentication, encrypted data storage, transaction history, and real-time balance updates. Built with focus on security and user experience.',
      image: '/placeholder.svg',
      technologies: ['React.js', 'Node.js', 'MySQL', 'JWT', 'Bcrypt', 'Chart.js'],
      status: 'completed',
      githubUrl: 'https://github.com/tanvi-aggarwal/banking-system',
      liveUrl: 'https://tanvi-banking.vercel.app',
      year: '2024'
    },
    {
      id: 3,
      title: 'AI Chatbot Assistant',
      category: 'AI/ML',
      description: 'Intelligent chatbot using OpenAI APIs and natural language processing',
      fullDescription: 'An advanced AI-powered chatbot that can understand context, provide intelligent responses, and learn from user interactions. Features include natural language processing, sentiment analysis, conversation memory, and integration with various APIs for enhanced functionality.',
      image: '/placeholder.svg',
      technologies: ['Python', 'OpenAI API', 'React.js', 'FastAPI', 'PostgreSQL', 'WebSocket'],
      status: 'in-progress',
      githubUrl: 'https://github.com/tanvi-aggarwal/ai-chatbot',
      liveUrl: '',
      year: '2024'
    },
    {
      id: 4,
      title: 'Portfolio Website',
      category: 'Frontend',
      description: 'Modern, animated portfolio showcasing my projects and skills',
      fullDescription: 'This very website! A modern, responsive portfolio built with React, TypeScript, and Tailwind CSS. Features smooth animations, interactive elements, glassmorphism design, and optimized performance. Includes contact form integration, SEO optimization, and mobile-first responsive design.',
      image: '/placeholder.svg',
      technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
      status: 'completed',
      githubUrl: 'https://github.com/tanvi-aggarwal/portfolio',
      liveUrl: 'https://tanvi-aggarwal.vercel.app',
      year: '2024'
    },
    {
      id: 5,
      title: 'College Management System',
      category: 'Full-Stack',
      description: 'Comprehensive system for managing college operations and student data',
      fullDescription: 'A complete college management solution handling student enrollment, course management, faculty administration, grade tracking, and communication. Features role-based access control, automated notifications, report generation, and dashboard analytics for administrators, faculty, and students.',
      image: '/placeholder.svg',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'PDF.js'],
      status: 'upcoming',
      githubUrl: '',
      liveUrl: '',
      year: '2024'
    },
    {
      id: 6,
      title: 'Smart Task Manager',
      category: 'AI/ML',
      description: 'AI-powered productivity app with intelligent task prioritization',
      fullDescription: 'An intelligent task management application that uses machine learning to prioritize tasks, predict completion times, and suggest optimal work schedules. Features include natural language task input, smart categorization, productivity analytics, and integration with calendar applications.',
      image: '/placeholder.svg',
      technologies: ['React.js', 'Python', 'TensorFlow', 'FastAPI', 'PostgreSQL', 'Redis'],
      status: 'upcoming',
      githubUrl: '',
      liveUrl: '',
      year: '2024'
    }
  ];

  const categories = ['All', 'Full-Stack', 'AI/ML', 'Frontend'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'in-progress':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'upcoming':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default:
        return 'bg-primary/20 text-primary border-primary/30';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      case 'upcoming':
        return 'Upcoming';
      default:
        return status;
    }
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient-primary mb-6 font-poppins">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto rounded-full mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my technical projects, from full-stack applications to AI-powered solutions.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground glow-primary'
                  : 'glass border border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/40'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-scale-in">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="glass rounded-2xl overflow-hidden border border-white/10 interactive group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Project image */}
              <div className="relative h-48 bg-gradient-hero opacity-20 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Code size={48} className="text-primary/60" />
                </div>
                {/* Status badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                    {getStatusText(project.status)}
                  </span>
                </div>
              </div>

              {/* Project content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-primary font-medium">{project.category}</span>
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Calendar size={14} />
                    {project.year}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex gap-2">
                  <Button
                    onClick={() => setSelectedProject(project.id)}
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl hover:glow-primary"
                  >
                    View Details
                  </Button>
                  
                  {project.githubUrl && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-primary/20 text-primary hover:bg-primary/10 hover:glow-primary"
                      onClick={() => window.open(project.githubUrl, '_blank')}
                    >
                      <Github size={16} />
                    </Button>
                  )}
                  
                  {project.liveUrl && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-primary/20 text-primary hover:bg-primary/10 hover:glow-primary"
                      onClick={() => window.open(project.liveUrl, '_blank')}
                    >
                      <ExternalLink size={16} />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project modal */}
        <Dialog open={selectedProject !== null} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-4xl glass border border-primary/20">
            {selectedProject && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-gradient-primary">
                    {projects.find(p => p.id === selectedProject)?.title}
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  {/* Project details */}
                  <div>
                    <p className="text-muted-foreground leading-relaxed">
                      {projects.find(p => p.id === selectedProject)?.fullDescription}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {projects.find(p => p.id === selectedProject)?.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-lg border border-primary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    {projects.find(p => p.id === selectedProject)?.githubUrl && (
                      <Button
                        onClick={() => window.open(projects.find(p => p.id === selectedProject)?.githubUrl, '_blank')}
                        className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground hover:glow-primary"
                      >
                        <Github size={16} />
                        View Source
                      </Button>
                    )}
                    
                    {projects.find(p => p.id === selectedProject)?.liveUrl && (
                      <Button
                        variant="outline"
                        onClick={() => window.open(projects.find(p => p.id === selectedProject)?.liveUrl, '_blank')}
                        className="flex items-center gap-2 border-primary/20 text-primary hover:bg-primary/10 hover:glow-primary"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </Button>
                    )}
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>

      {/* AI Project Recommender */}
      <ProjectRecommender />
    </section>
  );
};

export default Projects;