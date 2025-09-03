import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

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
