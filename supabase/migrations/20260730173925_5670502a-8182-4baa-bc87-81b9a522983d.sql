-- 1. Remove blanket public read policies on private/internal tables
DROP POLICY IF EXISTS "public_read_users" ON public.users;
DROP POLICY IF EXISTS "Resume data is publicly readable" ON public.resume_data;
DROP POLICY IF EXISTS "Achievements public read" ON public.achievements;
DROP POLICY IF EXISTS "Goals public read" ON public.goals;
DROP POLICY IF EXISTS "Ideas public read" ON public.ideas;
DROP POLICY IF EXISTS "PM roadmap public read" ON public.pm_roadmap;
DROP POLICY IF EXISTS "Deployments public read" ON public.deployments;
DROP POLICY IF EXISTS "UI prefs public read" ON public.ui_preferences;
DROP POLICY IF EXISTS "AI config public read" ON public.ai_assistant_config;

REVOKE SELECT ON public.users FROM anon, authenticated;
REVOKE SELECT ON public.resume_data FROM anon, authenticated;
REVOKE SELECT ON public.achievements FROM anon, authenticated;
REVOKE SELECT ON public.goals FROM anon, authenticated;
REVOKE SELECT ON public.ideas FROM anon, authenticated;
REVOKE SELECT ON public.pm_roadmap FROM anon, authenticated;
REVOKE SELECT ON public.deployments FROM anon, authenticated;
REVOKE SELECT ON public.ui_preferences FROM anon, authenticated;
REVOKE SELECT ON public.ai_assistant_config FROM anon, authenticated;

GRANT ALL ON public.users TO service_role;
GRANT ALL ON public.resume_data TO service_role;
GRANT ALL ON public.achievements TO service_role;
GRANT ALL ON public.goals TO service_role;
GRANT ALL ON public.ideas TO service_role;
GRANT ALL ON public.pm_roadmap TO service_role;
GRANT ALL ON public.deployments TO service_role;
GRANT ALL ON public.ui_preferences TO service_role;
GRANT ALL ON public.ai_assistant_config TO service_role;

-- 2. Harden trigger helper functions
CREATE OR REPLACE FUNCTION public.update_timestamp()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $function$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.update_resume_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $function$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$function$;

REVOKE ALL ON FUNCTION public.update_timestamp() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.update_resume_updated_at() FROM PUBLIC, anon, authenticated;