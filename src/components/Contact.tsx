import type React from 'react';
import { useState } from 'react';
import { Send, Mail, Phone, MapPin, Linkedin, Github, Instagram, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message must be less than 1000 characters")
});

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Validate form data
      const validatedData = contactFormSchema.parse(formData);

      // Analyze message with AI
      const { data: analysisData, error: analysisError } = await supabase.functions.invoke('analyze-contact', {
        body: validatedData
      });

      if (analysisError) {
        console.error('AI analysis error:', analysisError);
        // Continue even if analysis fails
      }

      // Call the edge function
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: validatedData
      });

      if (error) {
        throw new Error(error.message);
      }

      if (!data?.success) {
        throw new Error(data?.error || 'Failed to send message');
      }

      // Show success message with AI analysis if available
      const sentiment = analysisData?.sentiment || 'neutral';
      const summary = analysisData?.summary || 'Message received';
      
      toast({
        title: "Your message was analyzed and sent successfully!",
        description: `Sentiment: ${sentiment}. ${summary}`,
      });

      console.log('Message analysis:', { sentiment, summary });
      
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      
      if (error instanceof z.ZodError) {
        toast({
          title: "Validation Error",
          description: error.errors[0].message,
          variant: "destructive"
        });
      } else {
        toast({
          title: "Error",
          description: error instanceof Error ? error.message : "Failed to send message. Please try again.",
          variant: "destructive"
        });
      }
    } finally {
      setIsLoading(false);
    }
  };


  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/tanvi-aggarwal22',
      description: 'Professional networking'
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/Tanvigarg2904',
      description: 'Code repositories'
    }
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-hero opacity-10"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient-primary mb-6 font-poppins">
            Let's Connect
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Let's build something amazing together! I'm always excited to discuss new opportunities and innovative projects.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact form */}
          <div className="animate-slide-up mb-16">
            <div className="glass rounded-2xl p-8 md:p-12 border border-primary/20 hover:glow-primary transition-all duration-500">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-foreground mb-4">Send a Message</h3>
                <p className="text-muted-foreground">I'd love to hear from you. Send me a message and I'll respond as soon as possible.</p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Input
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="shimmer-interactive glass border-primary/20 focus:border-primary focus:glow-primary bg-transparent text-foreground placeholder:text-muted-foreground h-12"
                    />
                  </div>
                  
                  <div>
                    <Input
                      name="email"
                      type="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="shimmer-interactive glass border-primary/20 focus:border-primary focus:glow-primary bg-transparent text-foreground placeholder:text-muted-foreground h-12"
                    />
                  </div>
                </div>
                
                <div>
                  <Textarea
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="shimmer-interactive glass border-primary/20 focus:border-primary focus:glow-primary bg-transparent text-foreground placeholder:text-muted-foreground resize-none"
                  />
                </div>
                
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="shimmer-button w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 rounded-xl font-medium hover:glow-primary transition-all duration-300 text-lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>

          {/* Social links */}
          <div className="animate-slide-up">
            <div className="glass rounded-2xl p-8 md:p-12 border border-primary/20 hover:glow-primary transition-all duration-500">
              <div className="text-center mb-10">
                <h3 className="text-3xl font-bold text-foreground mb-4">Connect With Me</h3>
                <p className="text-muted-foreground text-lg">Find me on professional platforms and explore my work</p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 max-w-lg mx-auto">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shimmer-interactive flex items-center gap-4 p-6 rounded-xl glass border border-primary/10 hover:border-primary/30 hover:bg-primary/5 hover:shadow-lg hover:scale-105 transition-all duration-300 group flex-1 min-h-[80px]"
                    >
                      <div className="shimmer-icon p-3 rounded-full bg-primary/20 text-primary group-hover:glow-primary group-hover:scale-110 transition-all duration-300 flex-shrink-0">
                        <IconComponent size={28} />
                      </div>
                      <div className="flex-1">
                        <span className="font-semibold text-foreground group-hover:text-primary transition-colors text-lg block">{social.label}</span>
                        <span className="text-sm text-muted-foreground group-hover:text-muted-foreground/80 transition-colors">{social.description}</span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;