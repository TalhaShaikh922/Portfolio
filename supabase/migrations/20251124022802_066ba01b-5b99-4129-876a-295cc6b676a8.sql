-- 0. Enable required extension for UUIDs
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Shared timestamp trigger function
CREATE OR REPLACE FUNCTION public.update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 2. USERS table
CREATE TABLE IF NOT EXISTS public.users (
  user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name TEXT NOT NULL,
  legal_name TEXT,
  headline TEXT,
  about TEXT,
  primary_email TEXT,
  contact_phone TEXT,
  location TEXT,
  timezone TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public_read_users" ON public.users FOR SELECT USING (true);

DROP TRIGGER IF EXISTS trigger_users_update ON public.users;
CREATE TRIGGER trigger_users_update BEFORE UPDATE ON public.users FOR EACH ROW EXECUTE FUNCTION public.update_timestamp();

-- 3. Update resume_data table
ALTER TABLE public.resume_data ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE;

-- 4. Projects table
CREATE TABLE IF NOT EXISTS public.projects (
  project_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  tagline TEXT,
  summary TEXT,
  tech_stack TEXT[],
  roles TEXT[],
  repo_url TEXT,
  live_url TEXT,
  thumbnails JSONB,
  readme JSONB,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Projects public read" ON public.projects FOR SELECT USING (true);

DROP TRIGGER IF EXISTS trigger_projects_update ON public.projects;
CREATE TRIGGER trigger_projects_update BEFORE UPDATE ON public.projects FOR EACH ROW EXECUTE FUNCTION public.update_timestamp();

-- 5. Skills
CREATE TABLE IF NOT EXISTS public.skills (
  skill_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  category TEXT,
  name TEXT,
  level TEXT,
  proficiency INT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Skills public read" ON public.skills FOR SELECT USING (true);

DROP TRIGGER IF EXISTS trigger_skills_update ON public.skills;
CREATE TRIGGER trigger_skills_update BEFORE UPDATE ON public.skills FOR EACH ROW EXECUTE FUNCTION public.update_timestamp();

-- 6. Hobbies
CREATE TABLE IF NOT EXISTS public.hobbies (
  hobby_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  name TEXT,
  description TEXT,
  importance INT DEFAULT 3,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.hobbies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Hobbies public read" ON public.hobbies FOR SELECT USING (true);

DROP TRIGGER IF EXISTS trigger_hobbies_update ON public.hobbies;
CREATE TRIGGER trigger_hobbies_update BEFORE UPDATE ON public.hobbies FOR EACH ROW EXECUTE FUNCTION public.update_timestamp();

-- 7. Goals & roadmap
CREATE TABLE IF NOT EXISTS public.goals (
  goal_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  title TEXT,
  description TEXT,
  horizon TEXT,
  target_date DATE,
  progress INT DEFAULT 0,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.goals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Goals public read" ON public.goals FOR SELECT USING (true);

DROP TRIGGER IF EXISTS trigger_goals_update ON public.goals;
CREATE TRIGGER trigger_goals_update BEFORE UPDATE ON public.goals FOR EACH ROW EXECUTE FUNCTION public.update_timestamp();

-- 8. Education
CREATE TABLE IF NOT EXISTS public.education (
  edu_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  institution TEXT,
  degree TEXT,
  field_of_study TEXT,
  start_date DATE,
  end_date DATE,
  grade TEXT,
  description TEXT,
  documents JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Education public read" ON public.education FOR SELECT USING (true);

DROP TRIGGER IF EXISTS trigger_education_update ON public.education;
CREATE TRIGGER trigger_education_update BEFORE UPDATE ON public.education FOR EACH ROW EXECUTE FUNCTION public.update_timestamp();

-- 9. Certifications
CREATE TABLE IF NOT EXISTS public.certifications (
  cert_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  name TEXT,
  issuer TEXT,
  issue_date DATE,
  expiry_date DATE,
  credential_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.certifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Certifications public read" ON public.certifications FOR SELECT USING (true);

DROP TRIGGER IF EXISTS trigger_certifications_update ON public.certifications;
CREATE TRIGGER trigger_certifications_update BEFORE UPDATE ON public.certifications FOR EACH ROW EXECUTE FUNCTION public.update_timestamp();

-- 10. Experience / internships
CREATE TABLE IF NOT EXISTS public.experience (
  exp_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  company TEXT,
  title TEXT,
  start_date DATE,
  end_date DATE,
  description TEXT,
  skills_used TEXT[],
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.experience ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Experience public read" ON public.experience FOR SELECT USING (true);

DROP TRIGGER IF EXISTS trigger_experience_update ON public.experience;
CREATE TRIGGER trigger_experience_update BEFORE UPDATE ON public.experience FOR EACH ROW EXECUTE FUNCTION public.update_timestamp();

-- 11. UI Preferences
CREATE TABLE IF NOT EXISTS public.ui_preferences (
  pref_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  theme JSONB,
  animations JSONB,
  lottie JSONB,
  layout JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.ui_preferences ENABLE ROW LEVEL SECURITY;
CREATE POLICY "UI prefs public read" ON public.ui_preferences FOR SELECT USING (true);

DROP TRIGGER IF EXISTS trigger_ui_preferences_update ON public.ui_preferences;
CREATE TRIGGER trigger_ui_preferences_update BEFORE UPDATE ON public.ui_preferences FOR EACH ROW EXECUTE FUNCTION public.update_timestamp();

-- 12. AI Assistant Config
CREATE TABLE IF NOT EXISTS public.ai_assistant_config (
  config_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  assistant_name TEXT DEFAULT 'Portfolio Assistant',
  tone TEXT,
  assistant_personality JSONB,
  default_prompts JSONB,
  allowed_actions JSONB,
  privacy JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.ai_assistant_config ENABLE ROW LEVEL SECURITY;
CREATE POLICY "AI config public read" ON public.ai_assistant_config FOR SELECT USING (true);

DROP TRIGGER IF EXISTS trigger_ai_assistant_config_update ON public.ai_assistant_config;
CREATE TRIGGER trigger_ai_assistant_config_update BEFORE UPDATE ON public.ai_assistant_config FOR EACH ROW EXECUTE FUNCTION public.update_timestamp();

-- 13. Deployments
CREATE TABLE IF NOT EXISTS public.deployments (
  deploy_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  provider TEXT,
  domain TEXT,
  status TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.deployments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Deployments public read" ON public.deployments FOR SELECT USING (true);

DROP TRIGGER IF EXISTS trigger_deployments_update ON public.deployments;
CREATE TRIGGER trigger_deployments_update BEFORE UPDATE ON public.deployments FOR EACH ROW EXECUTE FUNCTION public.update_timestamp();

-- Enhancement tables
CREATE TABLE IF NOT EXISTS public.career_timeline (
  timeline_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  year TEXT,
  milestone TEXT,
  description TEXT,
  impact TEXT,
  position INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.career_timeline ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Career timeline public read" ON public.career_timeline FOR SELECT USING (true);

CREATE TABLE IF NOT EXISTS public.impact_metrics (
  metric_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  metric_key TEXT,
  metric_value JSONB,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.impact_metrics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Impact metrics public read" ON public.impact_metrics FOR SELECT USING (true);

CREATE TABLE IF NOT EXISTS public.project_insights (
  insight_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES public.projects(project_id) ON DELETE CASCADE,
  insight_text TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.project_insights ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Project insights public read" ON public.project_insights FOR SELECT USING (true);

CREATE TABLE IF NOT EXISTS public.skill_growth (
  growth_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  skill_id UUID REFERENCES public.skills(skill_id) ON DELETE CASCADE,
  year INT,
  level INT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.skill_growth ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Skill growth public read" ON public.skill_growth FOR SELECT USING (true);

CREATE TABLE IF NOT EXISTS public.pm_roadmap (
  pm_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  goal TEXT,
  status TEXT,
  next_action TEXT,
  due_date DATE,
  priority INT DEFAULT 3,
  created_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.pm_roadmap ENABLE ROW LEVEL SECURITY;
CREATE POLICY "PM roadmap public read" ON public.pm_roadmap FOR SELECT USING (true);

CREATE TABLE IF NOT EXISTS public.personality (
  pid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  traits JSONB,
  summary TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.personality ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Personality public read" ON public.personality FOR SELECT USING (true);

CREATE TABLE IF NOT EXISTS public.learning_now (
  learning_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  topic TEXT,
  description TEXT,
  started_at DATE,
  progress INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.learning_now ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Learning now public read" ON public.learning_now FOR SELECT USING (true);

CREATE TABLE IF NOT EXISTS public.achievements (
  achievement_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  title TEXT,
  description TEXT,
  year INT,
  created_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Achievements public read" ON public.achievements FOR SELECT USING (true);

CREATE TABLE IF NOT EXISTS public.ideas (
  idea_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  title TEXT,
  description TEXT,
  status TEXT DEFAULT 'idea',
  created_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.ideas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Ideas public read" ON public.ideas FOR SELECT USING (true);

CREATE TABLE IF NOT EXISTS public.blogs (
  blog_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(user_id) ON DELETE CASCADE,
  title TEXT,
  slug TEXT,
  content TEXT,
  tags TEXT[],
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Blogs public read" ON public.blogs FOR SELECT USING (true);

CREATE TABLE IF NOT EXISTS public.project_metrics (
  pmid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES public.projects(project_id) ON DELETE CASCADE,
  metric_key TEXT,
  metric_value JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.project_metrics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Project metrics public read" ON public.project_metrics FOR SELECT USING (true);

CREATE TABLE IF NOT EXISTS public.short_feedback (
  fid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES public.projects(project_id) ON DELETE SET NULL,
  name TEXT,
  comment TEXT,
  rating INT,
  created_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.short_feedback ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Feedback public read" ON public.short_feedback FOR SELECT USING (true);