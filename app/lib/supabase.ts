import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder_key';

// Create a mock client for build time or when credentials are missing
const createSupabaseClient = (): SupabaseClient => {
  // If we're in a build environment or missing credentials, return a mock client
  if (typeof window === 'undefined' && 
      (supabaseUrl === 'https://placeholder.supabase.co' || supabaseAnonKey === 'placeholder_key')) {
    return {
      from: () => ({
        select: () => ({
          eq: () => ({
            single: () => Promise.resolve({ data: null }),
            data: Promise.resolve([])
          }),
          data: Promise.resolve([])
        }),
        insert: () => Promise.resolve({ data: null }),
      }),
    } as unknown as SupabaseClient;
  }
  
  // Otherwise, create a real client
  return createClient(supabaseUrl, supabaseAnonKey);
};

export const supabase = createSupabaseClient();

// Database types based on the data model
export interface User {
  userId: string; // farcasterId
  walletAddress: string;
  createdAt: string;
}

export interface Remix {
  remixId: string;
  userId: string;
  originalContentIds: string[];
  remixedContentUrl: string; // IPFS URL
  creationTimestamp: string;
  earnings: number;
}

export interface OriginalContent {
  contentId: string;
  title: string;
  artistInfo: string;
  licensingUrl: string;
  rightsHolderWallet: string;
  contentUrl: string;
  contentType: 'audio' | 'video';
  duration: number;
  thumbnailUrl?: string;
}
