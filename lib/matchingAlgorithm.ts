import { User } from "./supabase";

/**
 * Result of a user match calculation
 */
export interface UserMatch {
  user: User;
  matchPercentage: number;
}

/**
 * Weights for different matching criteria
 */
const WEIGHTS = {
  hobbies: 0.4,
  skills: 0.3,
  major: 0.2,
  year: 0.1,
} as const;

/**
 * Calculate the Jaccard similarity between two arrays
 * (intersection size / union size)
 */
function calculateArraySimilarity(arr1: string[], arr2: string[]): number {
  if (arr1.length === 0 && arr2.length === 0) return 0;

  const set1 = new Set(arr1.map((item) => item.toLowerCase()));
  const set2 = new Set(arr2.map((item) => item.toLowerCase()));

  const intersection = new Set([...set1].filter((x) => set2.has(x)));
  const union = new Set([...set1, ...set2]);

  return union.size > 0 ? intersection.size / union.size : 0;
}

/**
 * Calculate match score between two users
 * Returns a score between 0 and 1
 */
function calculateMatchScore(currentUser: User, otherUser: User): number {
  let score = 0;

  // 1. Shared hobbies score (weight: 0.4)
  const hobbiesSimilarity = calculateArraySimilarity(
    currentUser.hobbies || [],
    otherUser.hobbies || []
  );
  score += hobbiesSimilarity * WEIGHTS.hobbies;

  // 2. Shared skills score (weight: 0.3)
  const skillsSimilarity = calculateArraySimilarity(
    currentUser.skills || [],
    otherUser.skills || []
  );
  score += skillsSimilarity * WEIGHTS.skills;

  // 3. Same major score (weight: 0.2)
  const sameMajor =
    currentUser.major &&
    otherUser.major &&
    currentUser.major === otherUser.major
      ? 1
      : 0;
  score += sameMajor * WEIGHTS.major;

  // 4. Same year score (weight: 0.1)
  const sameYear =
    currentUser.year && otherUser.year && currentUser.year === otherUser.year
      ? 1
      : 0;
  score += sameYear * WEIGHTS.year;

  return score;
}

/**
 * Find the top matches for the current user from a list of all users
 *
 * @param currentUser - The logged-in user
 * @param allUsers - All users in the system
 * @param topN - Number of top matches to return (default: 5, clamped between 3-5)
 * @returns Array of top matches with match percentages
 */
export function findTopMatches(
  currentUser: User,
  allUsers: User[],
  topN: number = 5
): UserMatch[] {
  // Filter out the current user
  const otherUsers = allUsers.filter((user) => user.id !== currentUser.id);

  // Calculate match scores for all other users
  const matches: UserMatch[] = otherUsers.map((user) => {
    const score = calculateMatchScore(currentUser, user);
    const matchPercentage = Math.round(score * 100);

    return {
      user,
      matchPercentage,
    };
  });

  // Sort by match percentage in descending order
  matches.sort((a, b) => b.matchPercentage - a.matchPercentage);

  // Return top N matches (clamped between 3 and 5)
  const numMatches = Math.min(Math.max(topN, 3), 5);
  return matches.slice(0, numMatches);
}
