"use client";

import { useState } from "react";
import { ConnectionWithUser } from "@/lib/supabase";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  acceptConnectionRequest,
  rejectConnectionRequest,
} from "@/app/actions/connections";
import { toast } from "sonner";
import { Loader2, Mail, BookOpen, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ConnectionRequestModalProps {
  request: ConnectionWithUser | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate: () => void;
}

export function ConnectionRequestModal({
  request,
  open,
  onOpenChange,
  onUpdate,
}: ConnectionRequestModalProps) {
  const [isAccepting, setIsAccepting] = useState(false);
  const [isRejecting, setIsRejecting] = useState(false);

  if (!request || !request.sender) return null;

  const handleAccept = async () => {
    setIsAccepting(true);
    try {
      const result = await acceptConnectionRequest(request.id);

      if (result.success) {
        toast.success(
          `You are now connected with ${request.sender?.name || "this user"}!`
        );
        onOpenChange(false);
        onUpdate();
      } else {
        toast.error(result.error || "Failed to accept connection request");
      }
    } catch (error) {
      console.error("Error accepting connection:", error);
      toast.error("An error occurred");
    } finally {
      setIsAccepting(false);
    }
  };

  const handleReject = async () => {
    setIsRejecting(true);
    try {
      const result = await rejectConnectionRequest(request.id);

      if (result.success) {
        toast.success("Connection request declined");
        onOpenChange(false);
        onUpdate();
      } else {
        toast.error(result.error || "Failed to reject connection request");
      }
    } catch (error) {
      console.error("Error rejecting connection:", error);
      toast.error("An error occurred");
    } finally {
      setIsRejecting(false);
    }
  };

  const sender = request.sender;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle>Connection Request</DialogTitle>
          <DialogDescription>
            Review this connection request and decide whether to accept or
            decline.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <div className="flex items-start gap-4 mb-4">
            <Avatar className="h-16 w-16">
              <AvatarImage
                src={sender.profile_pic || undefined}
                alt={sender.name || "User"}
              />
              <AvatarFallback className="bg-[#006747] text-white text-2xl">
                {sender.name?.charAt(0) || "?"}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-xl font-semibold">
                {sender.name || "Unknown User"}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                {sender.major && (
                  <Badge
                    variant="secondary"
                    className="bg-[#006747]/10 text-[#006747]"
                  >
                    <BookOpen size={12} className="mr-1" />
                    {sender.major}
                  </Badge>
                )}
                {sender.year && (
                  <Badge variant="outline">
                    <GraduationCap size={12} className="mr-1" />
                    Year {sender.year}
                  </Badge>
                )}
              </div>
              {sender.email && (
                <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                  <Mail size={14} />
                  <span className="truncate">{sender.email}</span>
                </div>
              )}
            </div>
          </div>

          {request.message && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm font-medium text-gray-700 mb-2">Message:</p>
              <p className="text-sm text-gray-600 whitespace-pre-wrap">
                {request.message}
              </p>
            </div>
          )}

          <div className="mt-4 text-xs text-gray-500">
            Sent on{" "}
            {new Date(request.created_at).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
              hour: "numeric",
              minute: "numeric",
            })}
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button
            variant="outline"
            onClick={handleReject}
            disabled={isAccepting || isRejecting}
            className="border-red-300 text-red-600 hover:bg-red-50"
          >
            {isRejecting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Declining...
              </>
            ) : (
              "Decline"
            )}
          </Button>
          <Button
            onClick={handleAccept}
            disabled={isAccepting || isRejecting}
            className="bg-[#006747] hover:bg-[#006747]/90"
          >
            {isAccepting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Accepting...
              </>
            ) : (
              "Accept Connection"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
