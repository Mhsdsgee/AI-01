import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

// Server-side client with service role
export const getServerSupabase = () => {
  return createClient(
    supabaseUrl,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
};

export interface User {
  id: string;
  email?: string;
  phone?: string;
  username: string;
  avatar_url?: string;
  created_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  github_repo_url?: string;
  tech_stack?: string;
  created_at: string;
}

export interface ChatSession {
  id: string;
  user_id: string;
  project_id?: string;
  title?: string;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  session_id: string;
  user_id: string;
  role: 'user' | 'assistant';
  content: string;
  model_used?: string;
  model_provider?: string;
  task_type?: string;
  created_at: string;
}

export interface AIModel {
  id: string;
  name: string;
  provider: string;
  description?: string;
  max_tokens?: number;
  speed?: string;
  capabilities?: string[];
  is_active: boolean;
}
