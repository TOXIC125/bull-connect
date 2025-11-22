"use client";

import { useState } from "react";
import { ConnectionWithUser } from "@/lib/supabase";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface NotificationsDropdownProps {
  requests: ConnectionWithUser[];
  onRequestClick: (request: ConnectionWithUser) => void;
}

export function NotificationsDropdown({
  requests,
  onRequestClick,
}: NotificationsDropdownProps) {
  const [open, setOpen] = useState(false);
  const pendingCount = requests.length;

  const truncateMessage = (message: string | null, maxLength: number = 50) => {
    if (!message) return "wants to connect with you";
    return message.length > maxLength
      ? `${message.substring(0, maxLength)}...`
      : message;
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative hover:bg-[#006747]/10"
        >
          <Bell className="h-5 w-5 text-[#006747]" />
          {pendingCount > 0 && (
            <Badge
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 hover:bg-red-600"
              variant="destructive"
            >
              {pendingCount > 9 ? "9+" : pendingCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel>Connection Requests</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {requests.length === 0 ? (
          <div className="p-4 text-center text-sm text-gray-500">
            No pending requests
          </div>
        ) : (
          <div className="max-h-[400px] overflow-y-auto">
            {requests.map((request) => (
              <DropdownMenuItem
                key={request.id}
                className="p-3 cursor-pointer focus:bg-[#006747]/5"
                onClick={() => {
                  onRequestClick(request);
                  setOpen(false);
                }}
              >
                <div className="flex items-start gap-3 w-full">
                  <Avatar className="h-10 w-10 shrink-0">
                    <AvatarImage
                      src={request.sender?.profile_pic || undefined}
                      alt={request.sender?.name || "User"}
                    />
                    <AvatarFallback className="bg-[#006747] text-white">
                      {request.sender?.name?.charAt(0) || "?"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">
                      {request.sender?.name || "Unknown User"}
                    </p>
                    <p className="text-xs text-gray-600 truncate">
                      {request.sender?.major || "No major specified"}
                      {request.sender?.year && ` • Year ${request.sender.year}`}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                      {truncateMessage(request.message)}
                    </p>
                  </div>
                </div>
              </DropdownMenuItem>
            ))}
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
