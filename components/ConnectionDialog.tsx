"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { sendConnectionRequest } from "@/app/actions/connections";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface ConnectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  senderId: string;
  receiverId: string;
  receiverName: string;
  onSuccess?: () => void;
}

export function ConnectionDialog({
  open,
  onOpenChange,
  senderId,
  receiverId,
  receiverName,
  onSuccess,
}: ConnectionDialogProps) {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!message.trim()) {
      toast.error("Please write a message");
      return;
    }

    setIsLoading(true);
    try {
      const result = await sendConnectionRequest(
        senderId,
        receiverId,
        message.trim()
      );

      if (result.success) {
        toast.success("Connection request sent!");
        setMessage("");
        onOpenChange(false);
        onSuccess?.();
      } else {
        toast.error(result.error || "Failed to send connection request");
      }
    } catch (error) {
      console.error("Error sending connection request:", error);
      toast.error("An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Connect with {receiverName}</DialogTitle>
          <DialogDescription>
            Write a friendly message to introduce yourself and explain why
            you&apos;d like to connect.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Textarea
            placeholder="Hi! I noticed we share similar interests and I'd love to connect..."
            value={message}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setMessage(e.target.value)
            }
            className="min-h-[120px]"
            maxLength={500}
          />
          <p className="text-xs text-gray-500 mt-2 text-right">
            {message.length}/500
          </p>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isLoading || !message.trim()}
            className="bg-[#006747] hover:bg-[#006747]/90"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              "Send Request"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
