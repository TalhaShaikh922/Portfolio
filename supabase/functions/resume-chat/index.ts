import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message } = await req.json();
    
    // Input validation
    if (typeof message !== 'string' || !message.trim()) {
      return new Response(
        JSON.stringify({ error: 'Message is required' }), 
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    if (message.length > 2000) {
      return new Response(
        JSON.stringify({ error: 'Message too long (max 2000 characters)' }), 
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Fetch all relevant data from multiple tables
    const [
      resumeDataResult,
      certificationsResult,
      skillsResult,
      hobbiesResult,
      educationResult,
      projectsResult,
      experienceResult,
      usersResult,
      achievementsResult
    ] = await Promise.all([
      supabase.from('resume_data').select('*').order('section'),
      supabase.from('certifications').select('*'),
      supabase.from('skills').select('*'),
      supabase.from('hobbies').select('*'),
      supabase.from('education').select('*'),
      supabase.from('projects').select('*'),
      supabase.from('experience').select('*'),
      supabase.from('users').select('*').limit(1),
      supabase.from('achievements').select('*')
    ]);

    // Build comprehensive context
    let resumeContext = '';

    // User info
    if (usersResult.data && usersResult.data.length > 0) {
      const user = usersResult.data[0];
      resumeContext += `USER INFO:\nName: ${user.display_name}\nHeadline: ${user.headline}\nAbout: ${user.about}\nLocation: ${user.location}\n\n`;
    }

    // Resume data sections
    if (resumeDataResult.data && resumeDataResult.data.length > 0) {
      resumeContext += 'RESUME SECTIONS:\n';
      resumeDataResult.data.forEach(item => {
        resumeContext += `${item.section.toUpperCase()}: ${item.title}\n${item.description}\n${JSON.stringify(item.details, null, 2)}\n\n`;
      });
    }

    // Certifications
    if (certificationsResult.data && certificationsResult.data.length > 0) {
      resumeContext += 'CERTIFICATIONS:\n';
      certificationsResult.data.forEach(cert => {
        resumeContext += `- ${cert.name} (Issuer: ${cert.issuer})\n  Notes: ${cert.notes || 'N/A'}\n`;
        if (cert.issue_date) resumeContext += `  Issue Date: ${cert.issue_date}\n`;
        if (cert.credential_url) resumeContext += `  URL: ${cert.credential_url}\n`;
      });
      resumeContext += '\n';
    }

    // Skills
    if (skillsResult.data && skillsResult.data.length > 0) {
      resumeContext += 'SKILLS:\n';
      skillsResult.data.forEach(skill => {
        resumeContext += `- ${skill.name} (Category: ${skill.category}, Level: ${skill.level}, Proficiency: ${skill.proficiency}%)\n`;
        if (skill.notes) resumeContext += `  Notes: ${skill.notes}\n`;
      });
      resumeContext += '\n';
    }

    // Hobbies
    if (hobbiesResult.data && hobbiesResult.data.length > 0) {
      resumeContext += 'HOBBIES & INTERESTS:\n';
      hobbiesResult.data.forEach(hobby => {
        resumeContext += `- ${hobby.name}: ${hobby.description || 'N/A'}\n`;
      });
      resumeContext += '\n';
    }

    // Education
    if (educationResult.data && educationResult.data.length > 0) {
      resumeContext += 'EDUCATION:\n';
      educationResult.data.forEach(edu => {
        resumeContext += `- ${edu.degree} in ${edu.field_of_study} at ${edu.institution}\n`;
        if (edu.start_date || edu.end_date) {
          resumeContext += `  Duration: ${edu.start_date || 'N/A'} to ${edu.end_date || 'Present'}\n`;
        }
        if (edu.description) resumeContext += `  ${edu.description}\n`;
      });
      resumeContext += '\n';
    }

    // Projects
    if (projectsResult.data && projectsResult.data.length > 0) {
      resumeContext += 'PROJECTS:\n';
      projectsResult.data.forEach(project => {
        resumeContext += `- ${project.name}: ${project.tagline || ''}\n`;
        if (project.summary) resumeContext += `  Summary: ${project.summary}\n`;
        if (project.tech_stack) resumeContext += `  Tech Stack: ${project.tech_stack.join(', ')}\n`;
        if (project.repo_url) resumeContext += `  Repository: ${project.repo_url}\n`;
        if (project.live_url) resumeContext += `  Live URL: ${project.live_url}\n`;
      });
      resumeContext += '\n';
    }

    // Experience
    if (experienceResult.data && experienceResult.data.length > 0) {
      resumeContext += 'EXPERIENCE:\n';
      experienceResult.data.forEach(exp => {
        resumeContext += `- ${exp.title} at ${exp.company}\n`;
        if (exp.start_date || exp.end_date) {
          resumeContext += `  Duration: ${exp.start_date || 'N/A'} to ${exp.end_date || 'Present'}\n`;
        }
        if (exp.description) resumeContext += `  ${exp.description}\n`;
        if (exp.skills_used) resumeContext += `  Skills: ${exp.skills_used.join(', ')}\n`;
      });
      resumeContext += '\n';
    }

    // Achievements
    if (achievementsResult.data && achievementsResult.data.length > 0) {
      resumeContext += 'ACHIEVEMENTS:\n';
      achievementsResult.data.forEach(achievement => {
        resumeContext += `- ${achievement.title} (${achievement.year || 'N/A'}): ${achievement.description || ''}\n`;
      });
      resumeContext += '\n';
    }

    console.log('Resume context length:', resumeContext.length);

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    // Call Lovable AI
    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: `You are Talha Shaikh's AI assistant on his portfolio website. You help visitors learn about Talha's background, skills, projects, certifications, education, hobbies, and experience. Be friendly, professional, and concise.

Here is Talha's complete portfolio information:

${resumeContext}

Answer questions based on this information. If asked about something not in the data, politely say you don't have that specific information and suggest what you can help with instead.`
          },
          {
            role: 'user',
            content: message.trim()
          }
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again in a moment.' }), 
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'Service temporarily unavailable. Please try again later.' }), 
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      throw new Error('AI service error');
    }

    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content;

    if (!aiResponse) {
      throw new Error('No response from AI');
    }

    return new Response(
      JSON.stringify({ response: aiResponse }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in resume-chat function:', error);
    const errorMessage = error instanceof Error ? error.message : 'An error occurred';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
