export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      achievements: {
        Row: {
          achievement_id: string
          created_at: string | null
          description: string | null
          title: string | null
          user_id: string | null
          year: number | null
        }
        Insert: {
          achievement_id?: string
          created_at?: string | null
          description?: string | null
          title?: string | null
          user_id?: string | null
          year?: number | null
        }
        Update: {
          achievement_id?: string
          created_at?: string | null
          description?: string | null
          title?: string | null
          user_id?: string | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "achievements_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      ai_assistant_config: {
        Row: {
          allowed_actions: Json | null
          assistant_name: string | null
          assistant_personality: Json | null
          config_id: string
          created_at: string | null
          default_prompts: Json | null
          privacy: Json | null
          tone: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          allowed_actions?: Json | null
          assistant_name?: string | null
          assistant_personality?: Json | null
          config_id?: string
          created_at?: string | null
          default_prompts?: Json | null
          privacy?: Json | null
          tone?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          allowed_actions?: Json | null
          assistant_name?: string | null
          assistant_personality?: Json | null
          config_id?: string
          created_at?: string | null
          default_prompts?: Json | null
          privacy?: Json | null
          tone?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_assistant_config_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      blogs: {
        Row: {
          blog_id: string
          content: string | null
          created_at: string | null
          metadata: Json | null
          slug: string | null
          tags: string[] | null
          title: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          blog_id?: string
          content?: string | null
          created_at?: string | null
          metadata?: Json | null
          slug?: string | null
          tags?: string[] | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          blog_id?: string
          content?: string | null
          created_at?: string | null
          metadata?: Json | null
          slug?: string | null
          tags?: string[] | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "blogs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      career_timeline: {
        Row: {
          created_at: string | null
          description: string | null
          impact: string | null
          milestone: string | null
          position: number | null
          timeline_id: string
          updated_at: string | null
          user_id: string | null
          year: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          impact?: string | null
          milestone?: string | null
          position?: number | null
          timeline_id?: string
          updated_at?: string | null
          user_id?: string | null
          year?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          impact?: string | null
          milestone?: string | null
          position?: number | null
          timeline_id?: string
          updated_at?: string | null
          user_id?: string | null
          year?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "career_timeline_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      certifications: {
        Row: {
          cert_id: string
          created_at: string | null
          credential_url: string | null
          expiry_date: string | null
          issue_date: string | null
          issuer: string | null
          name: string | null
          notes: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          cert_id?: string
          created_at?: string | null
          credential_url?: string | null
          expiry_date?: string | null
          issue_date?: string | null
          issuer?: string | null
          name?: string | null
          notes?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          cert_id?: string
          created_at?: string | null
          credential_url?: string | null
          expiry_date?: string | null
          issue_date?: string | null
          issuer?: string | null
          name?: string | null
          notes?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "certifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      deployments: {
        Row: {
          created_at: string | null
          deploy_id: string
          domain: string | null
          metadata: Json | null
          provider: string | null
          status: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          deploy_id?: string
          domain?: string | null
          metadata?: Json | null
          provider?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          deploy_id?: string
          domain?: string | null
          metadata?: Json | null
          provider?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "deployments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      education: {
        Row: {
          created_at: string | null
          degree: string | null
          description: string | null
          documents: Json | null
          edu_id: string
          end_date: string | null
          field_of_study: string | null
          grade: string | null
          institution: string | null
          start_date: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          degree?: string | null
          description?: string | null
          documents?: Json | null
          edu_id?: string
          end_date?: string | null
          field_of_study?: string | null
          grade?: string | null
          institution?: string | null
          start_date?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          degree?: string | null
          description?: string | null
          documents?: Json | null
          edu_id?: string
          end_date?: string | null
          field_of_study?: string | null
          grade?: string | null
          institution?: string | null
          start_date?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "education_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      experience: {
        Row: {
          company: string | null
          created_at: string | null
          description: string | null
          end_date: string | null
          exp_id: string
          metadata: Json | null
          skills_used: string[] | null
          start_date: string | null
          title: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          company?: string | null
          created_at?: string | null
          description?: string | null
          end_date?: string | null
          exp_id?: string
          metadata?: Json | null
          skills_used?: string[] | null
          start_date?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          company?: string | null
          created_at?: string | null
          description?: string | null
          end_date?: string | null
          exp_id?: string
          metadata?: Json | null
          skills_used?: string[] | null
          start_date?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "experience_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      goals: {
        Row: {
          created_at: string | null
          description: string | null
          goal_id: string
          horizon: string | null
          metadata: Json | null
          progress: number | null
          target_date: string | null
          title: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          goal_id?: string
          horizon?: string | null
          metadata?: Json | null
          progress?: number | null
          target_date?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          goal_id?: string
          horizon?: string | null
          metadata?: Json | null
          progress?: number | null
          target_date?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "goals_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      hobbies: {
        Row: {
          created_at: string | null
          description: string | null
          hobby_id: string
          importance: number | null
          name: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          hobby_id?: string
          importance?: number | null
          name?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          hobby_id?: string
          importance?: number | null
          name?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hobbies_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      ideas: {
        Row: {
          created_at: string | null
          description: string | null
          idea_id: string
          status: string | null
          title: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          idea_id?: string
          status?: string | null
          title?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          idea_id?: string
          status?: string | null
          title?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ideas_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      impact_metrics: {
        Row: {
          created_at: string | null
          description: string | null
          metric_id: string
          metric_key: string | null
          metric_value: Json | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          metric_id?: string
          metric_key?: string | null
          metric_value?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          metric_id?: string
          metric_key?: string | null
          metric_value?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "impact_metrics_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      learning_now: {
        Row: {
          created_at: string | null
          description: string | null
          learning_id: string
          progress: number | null
          started_at: string | null
          topic: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          learning_id?: string
          progress?: number | null
          started_at?: string | null
          topic?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          learning_id?: string
          progress?: number | null
          started_at?: string | null
          topic?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "learning_now_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      personality: {
        Row: {
          created_at: string | null
          pid: string
          summary: string | null
          traits: Json | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          pid?: string
          summary?: string | null
          traits?: Json | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          pid?: string
          summary?: string | null
          traits?: Json | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "personality_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      pm_roadmap: {
        Row: {
          created_at: string | null
          due_date: string | null
          goal: string | null
          next_action: string | null
          pm_id: string
          priority: number | null
          status: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          due_date?: string | null
          goal?: string | null
          next_action?: string | null
          pm_id?: string
          priority?: number | null
          status?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          due_date?: string | null
          goal?: string | null
          next_action?: string | null
          pm_id?: string
          priority?: number | null
          status?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pm_roadmap_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      project_insights: {
        Row: {
          created_at: string | null
          insight_id: string
          insight_text: string | null
          project_id: string | null
        }
        Insert: {
          created_at?: string | null
          insight_id?: string
          insight_text?: string | null
          project_id?: string | null
        }
        Update: {
          created_at?: string | null
          insight_id?: string
          insight_text?: string | null
          project_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_insights_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["project_id"]
          },
        ]
      }
      project_metrics: {
        Row: {
          created_at: string | null
          metric_key: string | null
          metric_value: Json | null
          pmid: string
          project_id: string | null
        }
        Insert: {
          created_at?: string | null
          metric_key?: string | null
          metric_value?: Json | null
          pmid?: string
          project_id?: string | null
        }
        Update: {
          created_at?: string | null
          metric_key?: string | null
          metric_value?: Json | null
          pmid?: string
          project_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_metrics_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["project_id"]
          },
        ]
      }
      projects: {
        Row: {
          created_at: string | null
          live_url: string | null
          metadata: Json | null
          name: string
          project_id: string
          readme: Json | null
          repo_url: string | null
          roles: string[] | null
          summary: string | null
          tagline: string | null
          tech_stack: string[] | null
          thumbnails: Json | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          live_url?: string | null
          metadata?: Json | null
          name: string
          project_id?: string
          readme?: Json | null
          repo_url?: string | null
          roles?: string[] | null
          summary?: string | null
          tagline?: string | null
          tech_stack?: string[] | null
          thumbnails?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          live_url?: string | null
          metadata?: Json | null
          name?: string
          project_id?: string
          readme?: Json | null
          repo_url?: string | null
          roles?: string[] | null
          summary?: string | null
          tagline?: string | null
          tech_stack?: string[] | null
          thumbnails?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "projects_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      resume_data: {
        Row: {
          created_at: string | null
          description: string | null
          details: Json | null
          id: string
          section: string
          title: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          details?: Json | null
          id?: string
          section: string
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          details?: Json | null
          id?: string
          section?: string
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "resume_data_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      short_feedback: {
        Row: {
          comment: string | null
          created_at: string | null
          fid: string
          name: string | null
          project_id: string | null
          rating: number | null
        }
        Insert: {
          comment?: string | null
          created_at?: string | null
          fid?: string
          name?: string | null
          project_id?: string | null
          rating?: number | null
        }
        Update: {
          comment?: string | null
          created_at?: string | null
          fid?: string
          name?: string | null
          project_id?: string | null
          rating?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "short_feedback_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["project_id"]
          },
        ]
      }
      skill_growth: {
        Row: {
          created_at: string | null
          growth_id: string
          level: number | null
          notes: string | null
          skill_id: string | null
          year: number | null
        }
        Insert: {
          created_at?: string | null
          growth_id?: string
          level?: number | null
          notes?: string | null
          skill_id?: string | null
          year?: number | null
        }
        Update: {
          created_at?: string | null
          growth_id?: string
          level?: number | null
          notes?: string | null
          skill_id?: string | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "skill_growth_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["skill_id"]
          },
        ]
      }
      skills: {
        Row: {
          category: string | null
          created_at: string | null
          level: string | null
          name: string | null
          notes: string | null
          proficiency: number | null
          skill_id: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          level?: string | null
          name?: string | null
          notes?: string | null
          proficiency?: number | null
          skill_id?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          level?: string | null
          name?: string | null
          notes?: string | null
          proficiency?: number | null
          skill_id?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skills_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      ui_preferences: {
        Row: {
          animations: Json | null
          created_at: string | null
          layout: Json | null
          lottie: Json | null
          pref_id: string
          theme: Json | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          animations?: Json | null
          created_at?: string | null
          layout?: Json | null
          lottie?: Json | null
          pref_id?: string
          theme?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          animations?: Json | null
          created_at?: string | null
          layout?: Json | null
          lottie?: Json | null
          pref_id?: string
          theme?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ui_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      users: {
        Row: {
          about: string | null
          contact_phone: string | null
          created_at: string | null
          display_name: string
          headline: string | null
          legal_name: string | null
          location: string | null
          primary_email: string | null
          timezone: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          about?: string | null
          contact_phone?: string | null
          created_at?: string | null
          display_name: string
          headline?: string | null
          legal_name?: string | null
          location?: string | null
          primary_email?: string | null
          timezone?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Update: {
          about?: string | null
          contact_phone?: string | null
          created_at?: string | null
          display_name?: string
          headline?: string | null
          legal_name?: string | null
          location?: string | null
          primary_email?: string | null
          timezone?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
