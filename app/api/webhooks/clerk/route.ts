import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  console.log("🎉 Webhook received!");

  try {
    const body = await request.json();
    console.log("📦 Webhook payload:", JSON.stringify(body, null, 2));

    const eventType = body.type;
    const userData = body.data;

    console.log("Event type:", eventType);

    if (eventType === "user.created" || eventType === "user.updated") {
      const clerkUserId = userData.id;

      // Find primary email
      const primaryEmail =
        userData.email_addresses?.find(
          (e: any) => e.id === userData.primary_email_address_id
        )?.email_address ??
        userData.email_addresses?.[0]?.email_address ??
        null;

      // Construct full name
      const firstName = userData.first_name ?? null;
      const lastName = userData.last_name ?? null;
      const name = [firstName, lastName].filter(Boolean).join(" ") || null;

      const profilePic = userData.image_url ?? null;

      // Extract metadata fields (if stored in public_metadata)
      const major = userData.public_metadata?.major ?? null;
      const year = userData.public_metadata?.year ?? null;
      const skills = userData.public_metadata?.skills ?? null;
      const hobbies = userData.public_metadata?.hobbies ?? null;
      const friendType = userData.public_metadata?.friend_type ?? null;

      // Handle timestamp conversion
      let createdAtIso: string | undefined;
      if (userData.created_at) {
        const timestamp =
          typeof userData.created_at === "number"
            ? userData.created_at
            : parseInt(String(userData.created_at));

        const timestampMs =
          timestamp < 1000000000000 ? timestamp * 1000 : timestamp;

        createdAtIso = new Date(timestampMs).toISOString();
      }

      console.log("💾 Upserting user to Supabase:", {
        clerk_id: clerkUserId,
        email: primaryEmail,
        name,
        major,
        year,
        skills,
        hobbies,
        friend_type: friendType,
      });

      // Upsert into Supabase users table
      const { data, error } = await supabase.from("users").upsert(
        {
          clerk_id: clerkUserId,
          email: primaryEmail,
          name,
          major,
          year,
          skills,
          hobbies,
          friend_type: friendType,
          profile_pic: profilePic,
          created_at: createdAtIso,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "clerk_id" }
      );

      if (error) {
        console.error("❌ Supabase upsert error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      console.log("✅ User synced successfully to Supabase!");
      return NextResponse.json(
        {
          message: "User synced successfully",
          data,
        },
        { status: 200 }
      );
    }

    if (eventType === "user.deleted") {
      const clerkUserId = userData.id;

      console.log("🗑️ Deleting user from Supabase:", clerkUserId);

      const { error } = await supabase
        .from("users")
        .delete()
        .eq("clerk_id", clerkUserId);

      if (error) {
        console.error("❌ Supabase delete error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      console.log("✅ User deleted from Supabase!");
      return NextResponse.json(
        { message: "User deleted successfully" },
        { status: 200 }
      );
    }

    return NextResponse.json({ message: "Event processed" }, { status: 200 });
  } catch (error) {
    console.error("❌ Error processing webhook:", error);
    return NextResponse.json(
      {
        message: "Error occurred",
        error: String(error),
      },
      { status: 500 }
    );
  }
}
