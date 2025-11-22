"use client";

import { useEffect, useState } from "react";
import { getTopMatches } from "@/app/actions/getTopMatches";
import { UserMatch } from "@/lib/matchingAlgorithm";
import { MatchCard } from "@/components/MatchCard";
import { UserSidebar } from "@/components/UserSidebar";
import { useUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, RefreshCw } from "lucide-react";

export default function MatchesPage() {
  const { user: currentUser, isLoaded } = useUser();
  const [matches, setMatches] = useState<UserMatch[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<UserMatch | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoaded && !currentUser) {
      redirect("/");
    }
  }, [currentUser, isLoaded]);

  const fetchMatches = async () => {
    if (!currentUser?.id) return;

    setLoading(true);
    const result = await getTopMatches(currentUser.id);
    if (result.success && result.matches) {
      setMatches(result.matches);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (isLoaded && currentUser) {
      fetchMatches();
    }
  }, [currentUser, isLoaded]);

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin h-12 w-12 text-[#006747] mx-auto mb-4" />
          <p className="text-gray-600">Finding your perfect matches...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="text-[#006747]" size={28} />
                <h1 className="text-2xl font-bold text-gray-900">
                  Your Top Matches
                </h1>
              </div>
              <p className="text-gray-600 text-sm mt-1">
                We found{" "}
                <span className="font-semibold text-[#006747]">
                  {matches.length}
                </span>{" "}
                highly compatible students for you
              </p>
            </div>
            <Button
              onClick={fetchMatches}
              variant="outline"
              className="border-[#006747] text-[#006747] hover:bg-[#006747]/10"
            >
              <RefreshCw size={18} className="mr-2" />
              Refresh Matches
            </Button>
          </div>

          {/* Info Banner */}
          <div className="bg-linear-to-r from-[#006747]/10 to-[#CFC493]/10 rounded-lg p-4 border border-[#006747]/20">
            <div className="flex items-start gap-3">
              <Sparkles className="text-[#006747] mt-0.5 shrink-0" size={20} />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">
                  How we calculate matches
                </h3>
                <p className="text-sm text-gray-600">
                  Match scores are based on shared hobbies (40%), shared skills
                  (30%), same major (20%), and same year (10%). Higher
                  percentages mean better compatibility!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {matches.length === 0 ? (
          <div className="text-center py-16">
            <Sparkles className="mx-auto h-16 w-16 text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No matches found yet
            </h3>
            <p className="text-gray-500 mb-4">
              Complete your profile to get better match recommendations
            </p>
            <Button
              onClick={() => redirect("/onboarding")}
              className="bg-[#006747] hover:bg-[#005038]"
            >
              Complete Profile
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6">
            {matches.map((match) => (
              <MatchCard
                key={match.user.id}
                user={match.user}
                matchPercentage={match.matchPercentage}
                isSelected={selectedMatch?.user.id === match.user.id}
                onClick={() => setSelectedMatch(match)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Sidebar */}
      {selectedMatch && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setSelectedMatch(null)}
          />
          <UserSidebar
            user={selectedMatch.user}
            onClose={() => setSelectedMatch(null)}
          />
        </>
      )}
    </div>
  );
}
