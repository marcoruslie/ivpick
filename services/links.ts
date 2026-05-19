import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, AffiliateLink } from "@/types/database";
import type { LinkValues } from "@/features/links/validation";

type Client = SupabaseClient<Database>;

/**
 * Fetch all affiliate links for a given user, ordered newest first.
 */
export async function getLinks(supabase: Client, userId: string): Promise<AffiliateLink[]> {
  const { data, error } = await supabase
    .from("affiliate_links")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

/**
 * Fetch every affiliate link in the database, ordered newest first.
 * Used by the public homepage — in this single-owner app these are the
 * owner's links, regardless of how many accounts exist.
 */
export async function getAllAffiliateLinks(supabase: Client): Promise<AffiliateLink[]> {
  const { data, error } = await supabase
    .from("affiliate_links")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

/**
 * Create a new affiliate link for a user.
 * Maps empty-string description/image_url to null before writing.
 */
export async function createLink(
  supabase: Client,
  userId: string,
  values: LinkValues,
): Promise<AffiliateLink> {
  const { data, error } = await supabase
    .from("affiliate_links")
    .insert({
      user_id: userId,
      title: values.title,
      affiliate_url: values.affiliate_url,
      description: values.description === "" ? null : values.description,
      image_url: values.image_url === "" ? null : values.image_url,
      category: values.category,
    })
    .select()
    .single();
  if (error) throw error;
  return data;
}

/**
 * Update an existing affiliate link by id.
 * Maps empty-string description/image_url to null before writing.
 */
export async function updateLink(
  supabase: Client,
  id: string,
  values: LinkValues,
): Promise<AffiliateLink> {
  const { data, error } = await supabase
    .from("affiliate_links")
    .update({
      title: values.title,
      affiliate_url: values.affiliate_url,
      description: values.description === "" ? null : values.description,
      image_url: values.image_url === "" ? null : values.image_url,
      category: values.category,
    })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

/**
 * Delete an affiliate link by id.
 */
export async function deleteLink(supabase: Client, id: string): Promise<void> {
  const { error } = await supabase.from("affiliate_links").delete().eq("id", id);
  if (error) throw error;
}
