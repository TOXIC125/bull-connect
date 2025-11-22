"use client";

import { useEffect, useState } from "react";
import { getUsers } from "@/app/actions/getUsers";
import { User } from "@/lib/supabase";
import { UserCard } from "@/components/UserCard";
import { UserSidebar } from "@/components/UserSidebar";
import { useUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Filter, Search, Loader2 } from "lucide-react";

export default function DashboardPage() {
  const { user: currentUser, isLoaded } = useUser();
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMajor, setSelectedMajor] = useState<string>("all");
  const [selectedYear, setSelectedYear] = useState<string>("all");

  useEffect(() => {
    if (isLoaded && !currentUser) {
      redirect("/");
    }
  }, [currentUser, isLoaded]);

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      const result = await getUsers();
      if (result.success && result.users) {
        // Filter out the current user from the list
        const filteredUsers = result.users.filter(
          (u) => u.clerk_id !== currentUser?.id
        );
        setUsers(filteredUsers);
      }
      setLoading(false);
    }

    if (isLoaded && currentUser) {
      fetchUsers();
    }
  }, [currentUser, isLoaded]);

  // Filter users based on search and filters
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      searchTerm === "" ||
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.major?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.skills?.some((skill) =>
        skill.toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      user.hobbies?.some((hobby) =>
        hobby.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesMajor =
      selectedMajor === "all" || user.major === selectedMajor;

    const matchesYear =
      selectedYear === "all" || user.year?.toString() === selectedYear;

    return matchesSearch && matchesMajor && matchesYear;
  });

  // Get unique majors and years for filters
  const majors = Array.from(new Set(users.map((u) => u.major).filter(Boolean)));
  const years = Array.from(new Set(users.map((u) => u.year).filter(Boolean)));

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin h-12 w-12 text-[#006747] mx-auto mb-4" />
          <p className="text-gray-600">Loading students...</p>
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
              <h1 className="text-2xl font-bold text-gray-900">
                Find Your Study Buddy
              </h1>
              <p className="text-gray-600 text-sm mt-1">
                There are{" "}
                <span className="font-semibold text-[#006747]">
                  {filteredUsers.length}
                </span>{" "}
                students looking to connect
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                className="border-[#006747] text-[#006747] hover:bg-[#006747]/10"
              >
                <Filter size={18} className="mr-2" />
                Filters
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search by name, major, skills, or interests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#006747] focus:border-transparent"
              />
            </div>

            <select
              value={selectedMajor}
              onChange={(e) => setSelectedMajor(e.target.value)}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#006747] focus:border-transparent"
            >
              <option value="all">All Majors</option>
              {majors.map((major) => (
                <option key={major!} value={major!}>
                  {major}
                </option>
              ))}
            </select>

            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#006747] focus:border-transparent"
            >
              <option value="all">All Years</option>
              {years.sort().map((year) => (
                <option key={year!} value={year!}>
                  Year {year}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4">
        {/* If no students are found */}
        {filteredUsers.length === 0 ? (
          <div className="text-center py-16">
            <Users className="mx-auto h-16 w-16 text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No students found
            </h3>
            <p className="text-gray-500">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-6">
            {filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                isSelected={selectedUser?.id === user.id}
                onClick={() => setSelectedUser(user)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Sidebar */}
      {selectedUser && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setSelectedUser(null)}
          />
          <UserSidebar
            user={selectedUser}
            onClose={() => setSelectedUser(null)}
          />
        </>
      )}
    </div>
  );
}
