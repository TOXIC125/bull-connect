"use client";

import { User } from "@/lib/supabase";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, BookOpen, GraduationCap } from "lucide-react";
import Image from "next/image";

interface UserCardProps {
  user: User;
  isSelected: boolean;
  onClick: () => void;
}

export function UserCard({ user, isSelected, onClick }: UserCardProps) {
  const yearText = user.year ? `Year ${user.year}` : "Year not specified";

  return (
    <Card
      className={`cursor-pointer transition-all hover:shadow-lg p-0 ${
        isSelected ? "ring-2 ring-[#006747]" : ""
      }`}
      onClick={onClick}
    >
      <div className="relative aspect-square overflow-hidden rounded-t-lg">
        {user.profile_pic ? (
          <Image
            src={user.profile_pic}
            alt={user.name || "Student"}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-linear-to-br from-[#006747] to-[#CFC493] flex items-center justify-center">
            <span className="text-6xl text-white font-bold">
              {user.name?.charAt(0) || "?"}
            </span>
          </div>
        )}
        {user.friend_type && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full">
            <span className="text-xs font-medium text-[#006747]">
              {user.friend_type}
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg truncate">
            {user.name || "Anonymous Student"}
          </h3>
          <div className="flex items-center gap-1 text-green-600">
            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
          </div>
        </div>

        {user.major && (
          <div className="flex items-center gap-1 text-sm text-gray-600 mb-1">
            <BookOpen size={14} />
            <span className="truncate">{user.major}</span>
          </div>
        )}

        <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
          <GraduationCap size={14} />
          <span>{yearText}</span>
        </div>

        {user.skills && user.skills.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {user.skills.slice(0, 3).map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="text-xs bg-[#006747]/10 text-[#006747] hover:bg-[#006747]/20"
              >
                {skill}
              </Badge>
            ))}
            {user.skills.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{user.skills.length - 3}
              </Badge>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
