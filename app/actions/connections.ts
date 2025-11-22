"use server";

import { supabase } from "@/lib/supabase";
import { Connection, ConnectionWithUser } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

// Send a connection request
export async function sendConnectionRequest(
  senderId: string,
  receiverId: string,
  message: string
) {
  try {
    // Check if a connection already exists
    const { data: existingConnection } = await supabase
      .from("connections")
      .select("*")
      .or(
        `and(sender_id.eq.${senderId},receiver_id.eq.${receiverId}),and(sender_id.eq.${receiverId},receiver_id.eq.${senderId})`
      )
      .single();

    if (existingConnection) {
      return {
        success: false,
        error: "Connection request already exists",
      };
    }

    // Create new connection request
    const { data, error } = await supabase
      .from("connections")
      .insert({
        sender_id: senderId,
        receiver_id: receiverId,
        message,
        status: "pending",
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating connection request:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/dashboard");
    return { success: true, data };
  } catch (error) {
    console.error("Error in sendConnectionRequest:", error);
    return { success: false, error: "Failed to send connection request" };
  }
}

// Get pending connection requests for a user (as receiver)
export async function getPendingConnectionRequests(userId: string) {
  try {
    const { data, error } = await supabase
      .from("connections")
      .select(
        `
        *,
        sender:sender_id (
          id,
          name,
          email,
          profile_pic,
          major,
          year
        )
      `
      )
      .eq("receiver_id", userId)
      .eq("status", "pending")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching connection requests:", error);
      return { success: false, error: error.message, data: [] };
    }

    return { success: true, data: data as ConnectionWithUser[] };
  } catch (error) {
    console.error("Error in getPendingConnectionRequests:", error);
    return {
      success: false,
      error: "Failed to fetch connection requests",
      data: [],
    };
  }
}

// Get all connections for a user (accepted connections)
export async function getAcceptedConnections(userId: string) {
  try {
    const { data, error } = await supabase
      .from("connections")
      .select(
        `
        *,
        sender:sender_id (
          id,
          name,
          email,
          profile_pic,
          major,
          year
        ),
        receiver:receiver_id (
          id,
          name,
          email,
          profile_pic,
          major,
          year
        )
      `
      )
      .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
      .eq("status", "accepted")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching connections:", error);
      return { success: false, error: error.message, data: [] };
    }

    return { success: true, data: data as ConnectionWithUser[] };
  } catch (error) {
    console.error("Error in getAcceptedConnections:", error);
    return { success: false, error: "Failed to fetch connections", data: [] };
  }
}

// Accept a connection request
export async function acceptConnectionRequest(connectionId: string) {
  try {
    const { data, error } = await supabase
      .from("connections")
      .update({ status: "accepted", updated_at: new Date().toISOString() })
      .eq("id", connectionId)
      .select()
      .single();

    if (error) {
      console.error("Error accepting connection request:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/dashboard");
    return { success: true, data };
  } catch (error) {
    console.error("Error in acceptConnectionRequest:", error);
    return { success: false, error: "Failed to accept connection request" };
  }
}

// Reject a connection request
export async function rejectConnectionRequest(connectionId: string) {
  try {
    const { data, error } = await supabase
      .from("connections")
      .update({ status: "rejected", updated_at: new Date().toISOString() })
      .eq("id", connectionId)
      .select()
      .single();

    if (error) {
      console.error("Error rejecting connection request:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/dashboard");
    return { success: true, data };
  } catch (error) {
    console.error("Error in rejectConnectionRequest:", error);
    return { success: false, error: "Failed to reject connection request" };
  }
}

// Check if connection exists between two users
export async function checkConnectionStatus(
  userId1: string,
  userId2: string
): Promise<{ exists: boolean; status?: string; connection?: Connection }> {
  try {
    const { data } = await supabase
      .from("connections")
      .select("*")
      .or(
        `and(sender_id.eq.${userId1},receiver_id.eq.${userId2}),and(sender_id.eq.${userId2},receiver_id.eq.${userId1})`
      )
      .single();

    if (data) {
      return { exists: true, status: data.status, connection: data };
    }

    return { exists: false };
  } catch (error) {
    return { exists: false };
  }
}
