import { CheckCircle } from 'lucide-react';

const WhyHireMe = () => {
  const reasons = [
    'Strong technical skills in Java backend development, SQL, and Data Science with Machine Learning',
    'Build practical, real-world solutions using clean code, structured problem solving, and analytical thinking',
    'Internship experience and academic projects show ability to understand workflows, collaborate effectively, and deliver results',
    'Consistent, motivated, and always willing to learn and improve'
  ];

  return (
    <section id="why-hire-me" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient-primary mb-6 font-poppins">
            Why Hire Me?
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto rounded-full mb-8"></div>
        </div>

        {/* Content */}
        <div className="glass rounded-2xl p-8 md:p-12 border border-primary/20 hover:glow-primary transition-all duration-500 animate-fade-in">
          <div className="space-y-6">
            {reasons.map((reason, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle className="text-primary w-6 h-6" />
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyHireMe;
