-- Create resume_data table to store all resume information
CREATE TABLE IF NOT EXISTS public.resume_data (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section TEXT NOT NULL,
  title TEXT,
  description TEXT,
  details JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.resume_data ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read resume data (public portfolio)
CREATE POLICY "Resume data is publicly readable"
  ON public.resume_data
  FOR SELECT
  USING (true);

-- Insert resume data based on your portfolio
INSERT INTO public.resume_data (section, title, description, details) VALUES
('personal', 'About Me', 'Passionate Computer Science student specializing in AI/ML', '{"name": "Talha Shaikh", "role": "AI/ML Engineer & Full-Stack Developer", "bio": "Building innovative solutions that bridge creativity and technology"}'),
('skills', 'Technical Skills', 'Programming and Technologies', '{"languages": ["Python", "JavaScript", "TypeScript", "Java"], "frameworks": ["React", "Node.js", "TensorFlow", "PyTorch"], "tools": ["Git", "Docker", "AWS", "MongoDB"]}'),
('education', 'Computer Science', 'Current Education', '{"degree": "Bachelor of Science in Computer Science", "focus": "Artificial Intelligence & Machine Learning", "status": "Current Student"}'),
('contact', 'Contact Information', 'How to reach me', '{"github": "https://github.com/TalhaShaikh922", "linkedin": "https://www.linkedin.com/in/shaikh-mohd-talha-2b634b28a", "email": "Available on request"}');

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_resume_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_resume_data_updated_at
  BEFORE UPDATE ON public.resume_data
  FOR EACH ROW
  EXECUTE FUNCTION public.update_resume_updated_at();