import { GraduationCap, Briefcase, Award } from 'lucide-react';

const About = () => {
  const timeline = [
    {
      type: 'education',
      icon: GraduationCap,
      title: 'B.Tech Computer Science & Engineering',
      subtitle: 'University Institute of Science and Technology, Kurukshetra University',
      year: '2022 - 2026',
      description: 'Currently in 3rd Year, focusing on Full-Stack Development and AI/ML'
    },
    {
      type: 'internship',
      icon: Briefcase,
      title: 'Full-Stack Development Intern',
      subtitle: 'Tech Startup (Upcoming)',
      year: '2024',
      description: 'Working on MERN stack projects and implementing AI solutions'
    },
    {
      type: 'achievement',
      icon: Award,
      title: 'Academic Excellence',
      subtitle: 'Consistent High Performer',
      year: '2022-2024',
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

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left column - Description */}
          <div className="animate-slide-up">
            <div className="glass rounded-2xl p-8 border border-primary/20 hover:glow-primary transition-all duration-500">
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Hello! I'm <span className="text-primary font-semibold">Tanvi Aggarwal</span>, a passionate and ambitious Computer Science and Engineering student currently in my 3rd year at the University Institute of Science and Technology, Kurukshetra University. With a strong foundation in programming, web development, and artificial intelligence, I am driven by the vision of creating intelligent, user-friendly, and aesthetically powerful digital solutions.
              </p>
              
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                My expertise spans across the <span className="text-secondary font-semibold">MERN stack</span> (MongoDB, Express.js, React.js, Node.js) along with hands-on experience in <span className="text-accent font-semibold">AI and machine learning</span> tools such as Python, TensorFlow, and PyTorch. I enjoy combining technical depth with creativity, designing websites and applications that are not only functional but also visually striking and intuitive.
              </p>

              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                I have worked on projects like an E-commerce Website, Banking System Website, and I am currently exploring AI-powered applications including intelligent chatbots and management systems. Each project reflects my curiosity, consistency, and commitment to learning new technologies while applying them in real-world problem-solving.
              </p>

              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Beyond coding, I am deeply passionate about <span className="text-neon font-semibold">UI/UX design</span> and believe that technology is at its best when it is inclusive, accessible, and delightful to use. My goal is to continuously evolve as a developer and innovator, contributing to meaningful projects that bridge the gap between creativity and technology.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                If you're looking for someone who is eager to learn, adapt, and build impactful digital experiences, let's connect and collaborate!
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