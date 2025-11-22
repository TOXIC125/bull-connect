"use client";

import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";
import { Button } from "./ui/button";
import Link from "next/link";
import { NotificationsDropdown } from "./NotificationsDropdown";
import { ConnectionRequestModal } from "./ConnectionRequestModal";
import { useEffect, useState } from "react";
import { getPendingConnectionRequests } from "@/app/actions/connections";
import { getUserByClerkId } from "@/app/actions/getUserByClerkId";
import { ConnectionWithUser } from "@/lib/supabase";

function Navbar() {
  const { user: clerkUser } = useUser();
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [pendingRequests, setPendingRequests] = useState<ConnectionWithUser[]>(
    []
  );
  const [selectedRequest, setSelectedRequest] =
    useState<ConnectionWithUser | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Fetch current user's Supabase ID
  useEffect(() => {
    async function fetchCurrentUser() {
      if (clerkUser?.id) {
        const result = await getUserByClerkId(clerkUser.id);
        if (result.success && result.user) {
          setCurrentUserId(result.user.id);
        }
      }
    }
    fetchCurrentUser();
  }, [clerkUser]);

  const fetchPendingRequests = async () => {
    if (!currentUserId) return;

    const result = await getPendingConnectionRequests(currentUserId);
    if (result.success && result.data) {
      setPendingRequests(result.data);
    }
  };

  useEffect(() => {
    fetchPendingRequests();

    // Poll for new requests every 30 seconds
    const interval = setInterval(fetchPendingRequests, 30000);
    return () => clearInterval(interval);
  }, [currentUserId]);

  const handleRequestClick = (request: ConnectionWithUser) => {
    setSelectedRequest(request);
    setModalOpen(true);
  };

  const handleModalUpdate = () => {
    // Refresh the pending requests list
    fetchPendingRequests();
  };

  return (
    <>
      <div className="p-4 flex items-center space-x-4 justify-between">
        <Link
          href="/"
          className="text-3xl font-bold hover:text-[#006747] transition-colors"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#006747] transform -skew-x-12"></div>
            <span className="text-xl font-semibold text-[#006747]">
              MatchABull
            </span>
          </div>
        </Link>
        <div className="flex items-center space-x-4">
          <SignedIn>
            <Link href="/matches">
              <Button
                variant="outline"
                className="border-[#006747] text-[#006747] hover:bg-[#006747]/10"
              >
                Top Matches
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                variant="outline"
                className="border-[#006747] text-[#006747] hover:bg-[#006747]/10"
              >
                Find Friends
              </Button>
            </Link>
            <NotificationsDropdown
              requests={pendingRequests}
              onRequestClick={handleRequestClick}
            />
          </SignedIn>
          <SignedOut>
            <SignInButton>
              <Button variant="outline">Sign In</Button>
            </SignInButton>
            <SignUpButton>
              <Button>Sign Up</Button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </div>

      <ConnectionRequestModal
        request={selectedRequest}
        open={modalOpen}
        onOpenChange={setModalOpen}
        onUpdate={handleModalUpdate}
      />
    </>
  );
}
export default Navbar;
