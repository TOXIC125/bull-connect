"use server";

import { supabase } from "@/lib/supabase";

export async function getUserByClerkId(clerkId: string) {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("clerk_id", clerkId)
      .single();

    if (error) {
      console.error("Error fetching user by clerk_id:", error);
      return { success: false, error: error.message, user: null };
    }

    return { success: true, user: data };
  } catch (error) {
    console.error("Error in getUserByClerkId:", error);
    return { success: false, error: "Failed to fetch user", user: null };
  }
}
