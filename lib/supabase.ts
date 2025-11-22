import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Database types based on your schema
export type User = {
  id: string;
  clerk_id: string;
  name: string | null;
  email: string | null;
  major: string | null;
  year: number | null;
  skills: string[] | null;
  hobbies: string[] | null;
  friend_type: string | null;
  profile_pic: string | null;
  created_at: string;
  updated_at: string;
};

export type Connection = {
  id: string;
  sender_id: string;
  receiver_id: string;
  status: "pending" | "accepted" | "rejected";
  message: string | null;
  created_at: string;
  updated_at: string;
};

export type ConnectionWithUser = Connection & {
  sender?: User;
  receiver?: User;
};
