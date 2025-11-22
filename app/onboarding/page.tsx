"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { updateProfile } from "@/app/actions/updateProfile";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

const majors = [
  "Accounting",
  "Aerospace Engineering",
  "Anthropology",
  "Biology",
  "Business Administration",
  "Chemical Engineering",
  "Chemistry",
  "Civil Engineering",
  "Computer Science",
  "Criminal Justice",
  "Data Science",
  "Economics",
  "Electrical Engineering",
  "Environmental Science",
  "Finance",
  "Graphic Design",
  "History",
  "Hospitality Management",
  "Information Systems",
  "International Relations",
  "Journalism",
  "Marketing",
  "Mathematics",
  "Mechanical Engineering",
  "Music",
  "Nursing",
  "Philosophy",
  "Physics",
  "Political Science",
  "Psychology",
  "Sociology",
  "Software Engineering",
  "Statistics",
  "Theater",
  "UX/UI Design",
  "Web Development",
];

const years = ["1", "2", "3", "4"];

const skills = [
  "JavaScript",
  "Python",
  "Java",
  "C++",
  "C#",
  "React",
  "Next.js",
  "Node.js",
  "SQL",
  "UI Design",
  "UX Design",
  "Figma",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Machine Learning",
  "Data Analysis",
  "Excel",
  "Marketing",
  "Copywriting",
  "Project Management",
  "Public Speaking",
  "Leadership",
  "Teamwork",
  "Problem Solving",
  "Creative Writing",
  "Photography",
  "Videography",
  "Social Media Management",
  "Critical Thinking",
  "Time Management",
];

const hobbies = [
  "Reading",
  "Writing",
  "Gaming",
  "Cooking",
  "Baking",
  "Hiking",
  "Running",
  "Cycling",
  "Swimming",
  "Yoga",
  "Meditation",
  "Painting",
  "Drawing",
  "Sculpting",
  "Dancing",
  "Singing",
  "Playing Instruments",
  "Traveling",
  "Photography",
  "Videography",
  "Gardening",
  "Coding",
  "Board Games",
  "Chess",
  "Puzzles",
  "Movies",
  "TV Shows",
  "Podcasts",
  "Music",
  "Fashion",
  "Fitness",
  "Sports",
  "Volunteering",
  "Collecting",
];

const friendTypes = [
  "Study Buddy",
  "Gym Buddy",
  "Social Friend",
  "Project Partner",
  "Gaming Partner",
  "Travel Buddy",
];

export default function OnboardingPage() {
  const router = useRouter();
  const [selectedMajor, setSelectedMajor] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedHobbies, setSelectedHobbies] = useState<string[]>([]);
  const [selectedFriendTypes, setSelectedFriendTypes] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleSelection = (
    item: string,
    selected: string[],
    setSelected: (items: string[]) => void
  ) => {
    if (selected.includes(item)) {
      setSelected(selected.filter((i) => i !== item));
    } else {
      setSelected([...selected, item]);
    }
  };

  const handleSubmit = async () => {
    // Validation
    if (!selectedMajor) {
      toast.error("Please select your major");
      return;
    }
    if (!selectedYear) {
      toast.error("Please select your year");
      return;
    }
    if (selectedSkills.length === 0) {
      toast.error("Please select at least one skill");
      return;
    }
    if (selectedHobbies.length === 0) {
      toast.error("Please select at least one hobby");
      return;
    }
    if (selectedFriendTypes.length === 0) {
      toast.error("Please select at least one friend type");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await updateProfile({
        major: selectedMajor,
        year: parseInt(selectedYear),
        skills: selectedSkills,
        hobbies: selectedHobbies,
        friend_type: selectedFriendTypes,
      });

      if (result.success) {
        toast.success("Profile updated successfully!");
        router.push("/dashboard");
      } else {
        toast.error(result.error || "Failed to update profile");
      }
    } catch (error) {
      toast.error("An unexpected error occurred");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-neutral-50 to-neutral-100 dark:from-neutral-950 dark:to-neutral-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 mb-2">
            Complete Your Profile
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Help us connect you with fellow students who share your interests
          </p>
        </div>

        <div className="space-y-8">
          {/* Major Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Major
                {selectedMajor && (
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                )}
              </CardTitle>
              <CardDescription>Select your field of study</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {majors.map((major) => (
                  <Badge
                    key={major}
                    variant={selectedMajor === major ? "default" : "outline"}
                    className="cursor-pointer px-4 py-2 text-sm transition-all hover:scale-105"
                    onClick={() => setSelectedMajor(major)}
                  >
                    {major}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Year Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Year
                {selectedYear && (
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                )}
              </CardTitle>
              <CardDescription>What year are you in?</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {years.map((year) => (
                  <div
                    key={year}
                    onClick={() => setSelectedYear(year)}
                    className={`
                      cursor-pointer rounded-lg border-2 p-6 text-center transition-all hover:scale-105
                      ${
                        selectedYear === year
                          ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-50 dark:bg-neutral-50 dark:text-neutral-900"
                          : "border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950"
                      }
                    `}
                  >
                    <div className="text-3xl font-bold">Year {year}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Skills Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Skills
                {selectedSkills.length > 0 && (
                  <span className="text-sm font-normal text-neutral-500">
                    ({selectedSkills.length} selected)
                  </span>
                )}
              </CardTitle>
              <CardDescription>
                Choose your skills and expertise
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant={
                      selectedSkills.includes(skill) ? "default" : "outline"
                    }
                    className="cursor-pointer px-4 py-2 text-sm transition-all hover:scale-105"
                    onClick={() =>
                      toggleSelection(skill, selectedSkills, setSelectedSkills)
                    }
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Hobbies Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Hobbies
                {selectedHobbies.length > 0 && (
                  <span className="text-sm font-normal text-neutral-500">
                    ({selectedHobbies.length} selected)
                  </span>
                )}
              </CardTitle>
              <CardDescription>
                What do you enjoy doing in your free time?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {hobbies.map((hobby) => (
                  <Badge
                    key={hobby}
                    variant={
                      selectedHobbies.includes(hobby) ? "default" : "outline"
                    }
                    className="cursor-pointer px-4 py-2 text-sm transition-all hover:scale-105"
                    onClick={() =>
                      toggleSelection(
                        hobby,
                        selectedHobbies,
                        setSelectedHobbies
                      )
                    }
                  >
                    {hobby}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Friend Type Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Looking For
                {selectedFriendTypes.length > 0 && (
                  <span className="text-sm font-normal text-neutral-500">
                    ({selectedFriendTypes.length} selected)
                  </span>
                )}
              </CardTitle>
              <CardDescription>
                What kind of connections are you interested in?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {friendTypes.map((type) => (
                  <div
                    key={type}
                    onClick={() =>
                      toggleSelection(
                        type,
                        selectedFriendTypes,
                        setSelectedFriendTypes
                      )
                    }
                    className={`
                      cursor-pointer rounded-lg border-2 p-6 text-center transition-all hover:scale-105
                      ${
                        selectedFriendTypes.includes(type)
                          ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-50 dark:bg-neutral-50 dark:text-neutral-900"
                          : "border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950"
                      }
                    `}
                  >
                    <div className="font-semibold text-lg">{type}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-center pt-4">
            <Button
              size="lg"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-12 py-6 text-lg font-semibold"
            >
              {isSubmitting ? "Saving..." : "Save & Continue"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
