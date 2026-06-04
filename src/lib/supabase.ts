import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️ Missing Supabase configuration. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder',
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
    },
  }
);

// biome-ignore: supabase requires generated types for proper typing
const db = supabase.from as (table: string) => any; // eslint-disable-line

export const getConsultations = async () => {
  const { data, error } = await db('consultations')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error('Failed to fetch consultations');
  return data;
};

export const createConsultation = async (data: Record<string, unknown>) => {
  const { data: result, error } = await db('consultations')
    .insert([data])
    .select();

  if (error) throw new Error('Failed to create consultation');
  return result?.[0];
};

export const getServices = async () => {
  const { data, error } = await db('services')
    .select('*')
    .order('title');

  if (error) throw new Error('Failed to fetch services');
  return data;
};

export const getServiceBySlug = async (slug: string) => {
  const { data, error } = await db('services')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) throw new Error('Failed to fetch service');
  return data;
};

export const getBlogArticles = async (limit: number = 3) => {
  const { data, error } = await db('blog_articles')
    .select('*')
    .eq('is_published', true)
    .order('published_at', { ascending: false })
    .limit(limit);

  if (error) throw new Error('Failed to fetch blog articles');
  return data;
};

export const getTestimonials = async () => {
  const { data, error } = await db('testimonials')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(4);

  if (error) throw new Error('Failed to fetch testimonials');
  return data;
};
