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
      title: 'College Management System',
      category: 'Backend',
      description: 'System for managing student data, faculty modules, and admin operations',
      fullDescription: 'A comprehensive college management solution handling student enrollment, faculty administration, course management, and administrative operations. Built with Java backend using JDBC for database connectivity with MySQL. Features include secure data handling, efficient query management, and modular architecture for scalability.',
      image: '/placeholder.svg',
      technologies: ['Java', 'JDBC', 'MySQL'],
      status: 'completed',
      githubUrl: 'https://github.com/tanvi-aggarwal/college-management',
      liveUrl: '',
      year: '2025'
    },
    {
      id: 2,
      title: 'Banking System',
      category: 'Backend',
      description: 'Secure simulation of banking operations such as deposits, withdrawals, and balance checks',
      fullDescription: 'A sophisticated banking system simulator with secure account management, transaction processing, and balance tracking. Built with Java backend using JDBC and MySQL database. Features include robust error handling, transaction validation, secure authentication, and real-time balance updates with focus on data integrity and security.',
      image: '/placeholder.svg',
      technologies: ['Java', 'JDBC', 'MySQL'],
      status: 'completed',
      githubUrl: 'https://github.com/tanvi-aggarwal/banking-system',
      liveUrl: '',
      year: '2025'
    },
    {
      id: 3,
      title: 'Student Result Analyzer',
      category: 'Data Science',
      description: 'Automated analysis and visualization of student result data',
      fullDescription: 'A comprehensive data analysis tool built with Python for processing and visualizing student academic results. Uses Pandas for data manipulation, NumPy for calculations, and Matplotlib for creating insightful charts and graphs. Automates result processing, generates performance reports, identifies trends, and provides statistical analysis of student performance data.',
      image: '/placeholder.svg',
      technologies: ['Python', 'Pandas', 'Matplotlib'],
      status: 'completed',
      githubUrl: 'https://github.com/tanvi-aggarwal/result-analyzer',
      liveUrl: '',
      year: '2025'
    },
    {
      id: 4,
      title: 'Portfolio Website',
      category: 'Frontend',
      description: 'A clean and responsive portfolio showcasing my skills and experience',
      fullDescription: 'This very website! A modern, responsive portfolio built with HTML, CSS, and JavaScript. Features clean design, smooth animations, interactive elements, and mobile-first responsive layout. Showcases projects, skills, and professional experience with optimized performance and SEO-friendly structure.',
      image: '/placeholder.svg',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      status: 'completed',
      githubUrl: 'https://github.com/tanvi-aggarwal/portfolio',
      liveUrl: 'https://tanvi-aggarwal.vercel.app',
      year: '2025'
    },
    {
      id: 5,
      title: 'E-Commerce API Backend',
      category: 'Backend',
      description: 'Backend API system for products, orders, and user authentication',
      fullDescription: 'A robust e-commerce backend API built with Java Spring Boot and MySQL. Handles product catalog management, order processing, user authentication, and secure payment integration. Features RESTful API design, JWT authentication, data validation, and efficient database operations for seamless e-commerce functionality.',
      image: '/placeholder.svg',
      technologies: ['Java', 'Spring Boot', 'MySQL'],
      status: 'completed',
      githubUrl: 'https://github.com/tanvi-aggarwal/ecommerce-api',
      liveUrl: '',
      year: '2026'
    },
    {
      id: 6,
      title: 'Machine Learning Prediction Model',
      category: 'Data Science',
      description: 'Predictive analytics for real-world datasets',
      fullDescription: 'A Machine Learning project for building predictive models on real-world datasets. Built with Python and Scikit-Learn, implements various ML algorithms including regression, classification, and clustering. Features comprehensive data preprocessing, feature engineering, model training, hyperparameter tuning, and performance evaluation.',
      image: '/placeholder.svg',
      technologies: ['Python', 'Scikit-Learn'],
      status: 'completed',
      githubUrl: 'https://github.com/tanvi-aggarwal/ml-prediction',
      liveUrl: '',
      year: '2026'
    }
  ];

  const categories = ['All', 'Backend', 'Data Science', 'Frontend'];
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
            A showcase of my backend systems, data science projects, and web development work.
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