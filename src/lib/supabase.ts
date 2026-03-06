import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  bio?: string;
  subscription_tier: 'free' | 'pro';
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  type: 'script' | 'image' | 'idea' | 'analysis';
  thumbnail_url?: string;
  content?: any;
  status: 'draft' | 'completed' | 'archived';
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: string;
  user_id: string;
  role: 'user' | 'ai';
  content: string;
  suggestions?: string[];
  created_at: string;
}

export interface Analytics {
  id: string;
  user_id: string;
  metric_type: 'overview' | 'engagement' | 'reach';
  value: number;
  change_percentage: number;
  period_start: string;
  period_end: string;
  created_at: string;
}

export interface Insight {
  id: string;
  user_id: string;
  type: 'best_time' | 'top_tags' | 'content_suggestion';
  title: string;
  description: string;
  data?: any;
  created_at: string;
}