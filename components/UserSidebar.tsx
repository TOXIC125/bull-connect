"use client";

import { useState, useEffect } from "react";
import { User } from "@/lib/supabase";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  X,
  Mail,
  BookOpen,
  GraduationCap,
  Briefcase,
  Heart,
  MessageCircle,
  UserPlus,
  UserCheck,
} from "lucide-react";
import Image from "next/image";
import { ConnectionDialog } from "./ConnectionDialog";
import { checkConnectionStatus } from "@/app/actions/connections";
import { getUserByClerkId } from "@/app/actions/getUserByClerkId";
import { useUser } from "@clerk/nextjs";

interface UserSidebarProps {
  user: User | null;
  onClose: () => void;
}

export function UserSidebar({ user, onClose }: UserSidebarProps) {
  const { user: clerkUser } = useUser();
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<{
    exists: boolean;
    status?: string;
  }>({ exists: false });
  const [isCheckingConnection, setIsCheckingConnection] = useState(true);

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

  useEffect(() => {
    async function checkConnection() {
      if (!user || !currentUserId) {
        setIsCheckingConnection(false);
        return;
      }

      const result = await checkConnectionStatus(currentUserId, user.id);
      setConnectionStatus(result);
      setIsCheckingConnection(false);
    }

    checkConnection();
  }, [user, currentUserId]);

  const handleConnectionSuccess = async () => {
    // Refresh connection status after sending request
    if (user && currentUserId) {
      const result = await checkConnectionStatus(currentUserId, user.id);
      setConnectionStatus(result);
    }
  };

  if (!user) return null;

  const yearText = user.year ? `Year ${user.year}` : "Year not specified";

  const getConnectionButtonContent = () => {
    if (isCheckingConnection) {
      return (
        <>
          <UserPlus size={18} className="mr-2" />
          Connect
        </>
      );
    }

    if (connectionStatus.exists) {
      if (connectionStatus.status === "pending") {
        return (
          <>
            <UserCheck size={18} className="mr-2" />
            Request Sent
          </>
        );
      } else if (connectionStatus.status === "accepted") {
        return (
          <>
            <UserCheck size={18} className="mr-2" />
            Connected
          </>
        );
      }
    }

    return (
      <>
        <UserPlus size={18} className="mr-2" />
        Connect
      </>
    );
  };

  return (
    <div className="fixed right-0 top-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 overflow-y-auto">
      <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Student Profile</h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div className="p-6">
        <div className="relative aspect-square overflow-hidden rounded-xl mb-6">
          {user.profile_pic ? (
            <Image
              src={user.profile_pic}
              alt={user.name || "Student"}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-linear-to-br from-[#006747] to-[#CFC493] flex items-center justify-center">
              <span className="text-8xl text-white font-bold">
                {user.name?.charAt(0) || "?"}
              </span>
            </div>
          )}
        </div>

        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1">
            {user.name || "Anonymous Student"}
          </h1>
          {user.friend_type && (
            <p className="text-sm text-gray-600">
              Looking for: {user.friend_type}
            </p>
          )}
        </div>

        <div className="space-y-4 mb-6">
          {user.major && (
            <div className="flex items-start gap-3">
              <div className="p-2 bg-[#006747]/10 rounded-lg">
                <BookOpen size={20} className="text-[#006747]" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">
                  Major
                </p>
                <p className="font-medium">{user.major}</p>
              </div>
            </div>
          )}

          <div className="flex items-start gap-3">
            <div className="p-2 bg-[#006747]/10 rounded-lg">
              <GraduationCap size={20} className="text-[#006747]" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">
                Academic Year
              </p>
              <p className="font-medium">{yearText}</p>
            </div>
          </div>

          {user.email && (
            <div className="flex items-start gap-3">
              <div className="p-2 bg-[#006747]/10 rounded-lg">
                <Mail size={20} className="text-[#006747]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 uppercase tracking-wide">
                  Email
                </p>
                <p className="font-medium truncate">{user.email}</p>
              </div>
            </div>
          )}
        </div>

        {user.skills && user.skills.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Briefcase size={18} className="text-[#006747]" />
              <h3 className="font-semibold">Skills</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="bg-[#006747]/10 text-[#006747] hover:bg-[#006747]/20"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {user.hobbies && user.hobbies.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Heart size={18} className="text-[#006747]" />
              <h3 className="font-semibold">Interests & Hobbies</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {user.hobbies.map((hobby) => (
                <Badge
                  key={hobby}
                  variant="outline"
                  className="border-[#006747] text-[#006747]"
                >
                  {hobby}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3 mt-8">
          <Button className="flex-1 bg-[#006747] hover:bg-[#005038] text-white">
            <MessageCircle size={18} className="mr-2" />
            Message
          </Button>
          <Button
            variant="outline"
            className="flex-1 border-[#006747] text-[#006747] hover:bg-[#006747]/10"
            onClick={() => setDialogOpen(true)}
            disabled={
              isCheckingConnection ||
              connectionStatus.exists ||
              !currentUserId ||
              currentUserId === user.id
            }
          >
            {getConnectionButtonContent()}
          </Button>
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-500 text-center">
            Member since{" "}
            {new Date(user.created_at).toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      {currentUserId && (
        <ConnectionDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          senderId={currentUserId}
          receiverId={user.id}
          receiverName={user.name || "this user"}
          onSuccess={handleConnectionSuccess}
        />
      )}
    </div>
  );
}
