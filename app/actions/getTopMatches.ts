"use server";

import { supabase } from "@/lib/supabase";
import { User } from "@/lib/supabase";
import { findTopMatches, UserMatch } from "@/lib/matchingAlgorithm";

export async function getTopMatches(
  currentUserId: string
): Promise<{ success: boolean; matches?: UserMatch[]; error?: string }> {
  try {
    // Fetch the current user
    const { data: currentUser, error: currentUserError } = await supabase
      .from("users")
      .select("*")
      .eq("clerk_id", currentUserId)
      .single();

    if (currentUserError || !currentUser) {
      console.error("Error fetching current user:", currentUserError);
      return { success: false, error: "Current user not found" };
    }

    // Fetch all users
    const { data: allUsers, error: allUsersError } = await supabase
      .from("users")
      .select("*");

    if (allUsersError) {
      console.error("Error fetching users:", allUsersError);
      return { success: false, error: allUsersError.message };
    }

    // Calculate top matches
    const topMatches = findTopMatches(
      currentUser as User,
      allUsers as User[],
      5
    );

    return { success: true, matches: topMatches };
  } catch (error) {
    console.error("Error getting top matches:", error);
    return { success: false, error: "Failed to get top matches" };
  }
}
