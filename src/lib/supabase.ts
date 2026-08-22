import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      global: {
        fetch: (...args) => fetch(...args)
      }
    })
  : null;

export interface InstagramPost {
  id: string;
  image_url: string;
  caption: string;
  likes_count: number;
  comments_count?: number;
  permalink?: string;
  media_type?: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  created_at?: string;
  tag?: string;
}

export interface InstagramReel {
  id: string;
  video_title: string;
  video_subtitle: string;
  video_description: string;
  cover_url: string;
  reel_url?: string;
  duration?: string;
  likes_count?: number;
  comments_count?: number;
}
