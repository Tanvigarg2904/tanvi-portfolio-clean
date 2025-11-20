import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface RecommendedProject {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
}

const ProjectRecommender = () => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<RecommendedProject | null>(null);
  const { toast } = useToast();

  const getRecommendation = async () => {
    if (!query.trim() || isLoading) return;

    setIsLoading(true);
    setRecommendation(null);

    try {
      const { data, error } = await supabase.functions.invoke('recommend-project', {
        body: { query: query.trim() }
      });

      if (error) throw error;

      setRecommendation(data.project);
      toast({
        title: "Project Recommended!",
        description: `Check out: ${data.project.title}`,
      });
    } catch (error) {
      console.error('Recommendation error:', error);
      toast({
        title: "Error",
        description: "Failed to get recommendation. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      getRecommendation();
    }
  };

  return (
    <div className="mt-12 pt-12 border-t border-border">
      <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <CardTitle>Not sure what to explore?</CardTitle>
          </div>
          <CardDescription>Ask AI to recommend a project based on your interests!</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="e.g., Machine Learning projects, Full-stack apps..."
              disabled={isLoading}
              className="flex-1"
            />
            <Button
              onClick={getRecommendation}
              disabled={isLoading || !query.trim()}
              className="shrink-0"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Finding...
                </>
              ) : (
                'Recommend'
              )}
            </Button>
          </div>

          {recommendation && (
            <Card className="border-primary/40 bg-background/50 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4">
              <CardHeader>
                <CardTitle className="text-lg">{recommendation.title}</CardTitle>
                <CardDescription>{recommendation.category}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">{recommendation.description}</p>
                <div className="flex flex-wrap gap-2">
                  {recommendation.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectRecommender;
