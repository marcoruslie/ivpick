export type Profile = {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  instagram_url: string | null;
  tiktok_url: string | null;
  youtube_url: string | null;
  website_url: string | null;
  created_at: string;
};

export type AffiliateLink = {
  id: string;
  user_id: string;
  affiliate_url: string;
  title: string;
  description: string | null;
  image_url: string | null;
  category: string | null;
  clicks_count: number;
  created_at: string;
};

export type ClickLog = {
  id: string;
  affiliate_id: string;
  clicked_at: string;
  ip_address: string | null;
};

export type ProfileVisit = {
  id: string;
  profile_id: string;
  visited_at: string;
  ip_address: string | null;
};

// Minimal Database type so the Supabase client is typed.
// Relationships: [] is required by @supabase/supabase-js GenericTable.
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Partial<Profile>;
        Update: Partial<Profile>;
        Relationships: [];
      };
      affiliate_links: {
        Row: AffiliateLink;
        Insert: Omit<AffiliateLink, "id" | "created_at" | "clicks_count"> &
          Partial<Pick<AffiliateLink, "clicks_count">>;
        Update: Partial<AffiliateLink>;
        Relationships: [];
      };
      click_logs: {
        Row: ClickLog;
        Insert: Partial<ClickLog>;
        Update: Partial<ClickLog>;
        Relationships: [];
      };
      profile_visits: {
        Row: ProfileVisit;
        Insert: Partial<ProfileVisit>;
        Update: Partial<ProfileVisit>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};
