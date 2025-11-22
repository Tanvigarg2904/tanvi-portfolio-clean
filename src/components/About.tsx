import { GraduationCap, Briefcase, Award } from 'lucide-react';

const About = () => {
  const timeline = [
    {
      type: 'education',
      icon: GraduationCap,
      title: 'B.Tech Computer Science & Engineering',
      subtitle: 'University Institute of Science and Technology, Kurukshetra University',
      year: '2023 - 2027',
      description: 'Currently in 3rd Year'
    },
    {
      type: 'internship',
      icon: Briefcase,
      title: 'Software Development Intern',
      subtitle: 'Hausse (OCPD Pvt. Ltd.)',
      year: '2025',
      description: 'Completed an IT internship focused on backend tasks, documentation, and internal system workflows. Improved understanding of industry practices, teamwork, structured problem solving, and professional communication.'
    },
    {
      type: 'achievement',
      icon: Award,
      title: 'Academic Excellence',
      subtitle: 'Consistent High Performer',
      year: '2023-2025',
      description: 'Maintained excellent academic record while building practical projects'
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient-primary mb-6 font-poppins">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto rounded-full mb-8"></div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 animate-fade-in">
          {[
            { number: "2+", label: "Years of Learning" },
            { number: "5+", label: "Technologies Mastered" },
            { number: "10+", label: "Projects Built" },
            { number: "100%", label: "Dedication to Growth" }
          ].map((stat, index) => (
            <div 
              key={index} 
              className="glass rounded-xl p-6 border border-primary/20 hover:glow-primary transition-all duration-300 text-center animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-3xl md:text-4xl font-bold text-gradient-primary mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left column - Description */}
          <div className="animate-slide-up">
            <div className="glass rounded-2xl p-8 border border-primary/20 hover:glow-primary transition-all duration-500">
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Hello! I'm <span className="text-primary font-semibold">Tanvi Aggarwal</span>, a passionate and driven Computer Science and Engineering student (2023–2027) at UIET, Kurukshetra University. I specialize in <span className="text-primary font-semibold">Java backend development</span>, <span className="text-primary font-semibold">SQL databases</span>, and <span className="text-primary font-semibold">Data Science with Machine Learning</span>. I focus on building efficient, reliable, and practical digital solutions.
              </p>
              
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                I have worked on backend systems, data analysis tools, automation projects, and web solutions including E-commerce systems, Banking platforms, College management systems, AI-based productivity tools, and data-driven applications. My approach combines clean architecture with logical design to build systems that are both scalable and user-friendly.
              </p>

              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                My technical focus currently includes <span className="text-primary font-semibold">Java, JDBC, MySQL, Python, Pandas, NumPy, Scikit-Learn</span>, and real-world ML model building. I enjoy solving meaningful problems, understanding data deeply, and delivering solutions that create value.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm consistent, disciplined, and always eager to learn more. If you're looking for someone who brings backend development ability along with data-driven thinking, I'm ready to contribute.
              </p>
            </div>
          </div>

          {/* Right column - Timeline */}
          <div className="animate-slide-up">
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="flex-shrink-0">
                    <div className={`p-3 rounded-full glass border-2 group-hover:glow-primary transition-all duration-300 ${
                      item.type === 'education' ? 'border-primary/30 text-primary' :
                      item.type === 'internship' ? 'border-secondary/30 text-secondary' :
                      'border-accent/30 text-accent'
                    }`}>
                      <item.icon size={24} />
                    </div>
                  </div>
                  
                  <div className="flex-1 glass rounded-xl p-6 border border-white/10 group-hover:glow-primary transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                      <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                      <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                        item.type === 'education' ? 'bg-primary/20 text-primary' :
                        item.type === 'internship' ? 'bg-secondary/20 text-secondary' :
                        'bg-accent/20 text-accent'
                      }`}>
                        {item.year}
                      </span>
                    </div>
                    <p className="text-primary font-medium mb-2">{item.subtitle}</p>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;