import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const projects = [
  {
    id: 1,
    title: 'E-Commerce Website',
    category: 'Full-Stack',
    description: 'A modern, responsive e-commerce platform built with MERN stack',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Stripe API', 'JWT']
  },
  {
    id: 2,
    title: 'Banking System Website',
    category: 'Full-Stack',
    description: 'Secure banking application with transaction simulation',
    technologies: ['React.js', 'Node.js', 'MySQL', 'JWT', 'Bcrypt', 'Chart.js']
  },
  {
    id: 3,
    title: 'AI Chatbot Assistant',
    category: 'AI/ML',
    description: 'Intelligent chatbot using OpenAI APIs and natural language processing',
    technologies: ['Python', 'OpenAI API', 'React.js', 'FastAPI', 'PostgreSQL', 'WebSocket']
  },
  {
    id: 4,
    title: 'Portfolio Website',
    category: 'Frontend',
    description: 'Modern, animated portfolio showcasing my projects and skills',
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel']
  },
  {
    id: 5,
    title: 'College Management System',
    category: 'Full-Stack',
    description: 'Comprehensive system for managing college operations and student data',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'PDF.js']
  },
  {
    id: 6,
    title: 'Weather Dashboard',
    category: 'Frontend',
    description: 'Real-time weather application with interactive visualizations',
    technologies: ['React.js', 'TypeScript', 'Weather API', 'Chart.js', 'Tailwind CSS']
  }
];

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { query } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');

    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const projectsList = projects.map((p, i) => 
      `${i + 1}. ${p.title} (${p.category}): ${p.description} - Tech: ${p.technologies.join(', ')}`
    ).join('\n');

    const systemPrompt = `You are an AI assistant that recommends projects from Tanvi's portfolio based on user interest.

Available projects:
${projectsList}

Based on the user's query, recommend ONE most relevant project by responding with ONLY the project number (1-6).
If the query is unclear or doesn't match any project well, recommend project 3 (AI Chatbot) as default.
Respond with just the number, nothing else.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: query }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content.trim();
    
    // Extract number from response
    const projectNumber = parseInt(aiResponse.match(/\d+/)?.[0] || '3');
    const recommendedProject = projects[projectNumber - 1] || projects[2];

    console.log('Project recommendation:', { query, recommended: recommendedProject.title });

    return new Response(
      JSON.stringify({ project: recommendedProject }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in recommend-project function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
