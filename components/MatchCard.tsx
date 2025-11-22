"use client";

import { User } from "@/lib/supabase";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, BookOpen, GraduationCap, Heart } from "lucide-react";
import Image from "next/image";

interface MatchCardProps {
  user: User;
  matchPercentage: number;
  isSelected: boolean;
  onClick: () => void;
}

export function MatchCard({
  user,
  matchPercentage,
  isSelected,
  onClick,
}: MatchCardProps) {
  const yearText = user.year ? `Year ${user.year}` : "Year not specified";

  // Determine color based on match percentage
  const getMatchColor = (percentage: number) => {
    if (percentage >= 70) return "text-green-600 bg-green-50";
    if (percentage >= 50) return "text-yellow-600 bg-yellow-50";
    return "text-orange-600 bg-orange-50";
  };

  const getMatchLabel = (percentage: number) => {
    if (percentage >= 70) return "Great Match";
    if (percentage >= 50) return "Good Match";
    return "Potential Match";
  };

  return (
    <Card
      className={`cursor-pointer transition-all p-0 hover:shadow-lg ${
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

        {/* Match Percentage Badge */}
        <div className="absolute top-3 left-3">
          <div
            className={`px-3 py-2 rounded-lg backdrop-blur-sm font-bold text-sm ${getMatchColor(
              matchPercentage
            )}`}
          >
            <div className="flex items-center gap-1">
              <Heart size={14} className="fill-current" />
              <span>{matchPercentage}%</span>
            </div>
          </div>
        </div>

        {user.friend_type && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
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

        {/* Match Label */}
        <div className="mb-2">
          <span
            className={`text-xs font-medium px-2 py-1 rounded-full ${getMatchColor(
              matchPercentage
            )}`}
          >
            {getMatchLabel(matchPercentage)}
          </span>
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
