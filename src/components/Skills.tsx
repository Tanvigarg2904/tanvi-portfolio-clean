import { 
  Code2, 
  Database, 
  Brain, 
  BarChart3, 
  Globe, 
  FileCode, 
  PieChart, 
  Layers, 
  Lightbulb,
  Blocks
} from 'lucide-react';

const Skills = () => {
  const skills = [
    {
      name: 'Java Development',
      description: 'Java, OOP, JDBC, Servlets, JSP, Spring Boot. Focus: backend logic, APIs, database-driven systems.',
      icon: Code2
    },
    {
      name: 'Web Development',
      description: 'HTML, CSS, JavaScript, Bootstrap, MySQL. Focus: responsive and clean interfaces.',
      icon: Globe
    },
    {
      name: 'Data Science with Machine Learning',
      description: 'Python, Pandas, NumPy, Matplotlib, Scikit-Learn. Focus: data preparation, model building, predictive analytics, and insights.',
      icon: Brain
    },
    {
      name: 'Tools & Problem Solving',
      description: 'Git, GitHub, VS Code, Jupyter Notebook, debugging, optimized coding.',
      icon: Lightbulb
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient-primary mb-6 font-poppins">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto rounded-full mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and capabilities.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 animate-fade-in">
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            
            return (
              <div
                key={skill.name}
                className="glass rounded-xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 animate-scale-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    <IconComponent size={28} />
                  </div>
                  <h3 className="font-bold text-lg text-foreground">{skill.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;