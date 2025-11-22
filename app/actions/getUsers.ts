"use server";

import { supabase } from "@/lib/supabase";
import { User } from "@/lib/supabase";

export async function getUsers(): Promise<{
  success: boolean;
  users?: User[];
  error?: string;
}> {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase error:", error);
      return { success: false, error: error.message };
    }

    return { success: true, users: data as User[] };
  } catch (error) {
    console.error("Error fetching users:", error);
    return { success: false, error: "Failed to fetch users" };
  }
}
