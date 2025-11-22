"use server";

import { auth } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";

export type ProfileData = {
  major: string;
  year: number;
  skills: string[];
  hobbies: string[];
  friend_type: string[];
};

export async function updateProfile(data: ProfileData) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Not authenticated" };
    }

    const { error } = await supabase
      .from("users")
      .update({
        major: data.major,
        year: data.year,
        skills: data.skills,
        hobbies: data.hobbies,
        friend_type: data.friend_type.join(", "), // Store as comma-separated string
        updated_at: new Date().toISOString(),
      })
      .eq("clerk_id", userId);

    if (error) {
      console.error("Supabase error:", error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error("Server action error:", error);
    return { success: false, error: "Failed to update profile" };
  }
}
