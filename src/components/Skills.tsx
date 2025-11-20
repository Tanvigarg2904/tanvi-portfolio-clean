import { useState } from 'react';
import { 
  Code2, 
  Database, 
  Brain, 
  Palette, 
  Server, 
  Globe, 
  GitBranch, 
  Zap,
  Heart,
  Users,
  Lightbulb
} from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');

  const skillCategories = {
    frontend: {
      title: 'Frontend Development',
      icon: Globe,
      color: 'primary',
      skills: [
        { name: 'HTML5', level: 90, icon: Code2 },
        { name: 'CSS3', level: 85, icon: Palette },
        { name: 'JavaScript', level: 88, icon: Zap },
        { name: 'React.js', level: 85, icon: Code2 },
        { name: 'Tailwind CSS', level: 90, icon: Palette },
        { name: 'Bootstrap', level: 80, icon: Palette }
      ]
    },
    backend: {
      title: 'Backend Development',
      icon: Server,
      color: 'secondary',
      skills: [
        { name: 'Node.js', level: 80, icon: Server },
        { name: 'Express.js', level: 82, icon: Server },
        { name: 'REST APIs', level: 85, icon: Zap },
        { name: 'MongoDB', level: 78, icon: Database },
        { name: 'MySQL', level: 75, icon: Database }
      ]
    },
    ai: {
      title: 'AI/ML & Tools',
      icon: Brain,
      color: 'accent',
      skills: [
        { name: 'Python', level: 82, icon: Brain },
        { name: 'TensorFlow', level: 70, icon: Brain },
        { name: 'PyTorch', level: 68, icon: Brain },
        { name: 'OpenAI APIs', level: 75, icon: Zap },
        { name: 'Git/GitHub', level: 88, icon: GitBranch }
      ]
    },
    soft: {
      title: 'Soft Skills',
      icon: Heart,
      color: 'neon',
      skills: [
        { name: 'Problem Solving', level: 92, icon: Lightbulb },
        { name: 'Team Collaboration', level: 88, icon: Users },
        { name: 'Creative Design', level: 85, icon: Palette },
        { name: 'Communication', level: 87, icon: Heart },
        { name: 'Leadership', level: 80, icon: Users }
      ]
    }
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return 'border-primary/30 text-primary hover:glow-primary';
      case 'secondary':
        return 'border-secondary/30 text-secondary hover:glow-secondary';
      case 'accent':
        return 'border-accent/30 text-accent hover:glow-accent';
      case 'neon':
        return 'border-neon/30 text-neon hover:glow-neon';
      default:
        return 'border-primary/30 text-primary hover:glow-primary';
    }
  };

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
            A comprehensive overview of my technical abilities and soft skills as a MERN Stack Developer and AI enthusiast.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in">
          {Object.entries(skillCategories).map(([key, category]) => {
            const IconComponent = category.icon;
            return (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`shimmer-interactive flex items-center gap-2 px-6 py-3 rounded-full glass border-2 transition-all duration-300 ${
                  activeCategory === key
                    ? `${getColorClasses(category.color)} bg-${category.color}/10`
                    : 'border-white/10 text-muted-foreground hover:text-primary hover:border-primary/30'
                }`}
              >
                <IconComponent size={20} />
                <span className="font-medium">{category.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skills grid */}
        <div className="animate-scale-in">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories[activeCategory as keyof typeof skillCategories].skills.map((skill, index) => {
              const IconComponent = skill.icon;
              const category = skillCategories[activeCategory as keyof typeof skillCategories];
              
              return (
                <div
                  key={skill.name}
                  className={`shimmer-interactive glass rounded-xl p-6 border-2 hover:${getColorClasses(category.color).split(' ')[2]} transition-all duration-300`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg ${getColorClasses(category.color).split(' ')[1]} bg-${category.color}/20`}>
                      <IconComponent size={20} />
                    </div>
                    <h3 className="font-semibold text-foreground">{skill.name}</h3>
                  </div>
                  
                  {/* Skill level bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Proficiency</span>
                      <span className={`font-medium ${getColorClasses(category.color).split(' ')[1]}`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full bg-gradient-to-r from-${category.color} to-${category.color}-glow transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;