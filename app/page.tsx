import { Heart, ExternalLink, Play, Volume2 } from "lucide-react";

import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="px-8 py-6 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#006747] transform -skew-x-12"></div>
          <span className="text-xl font-semibold text-[#006747]">
            BullsConnect
          </span>
        </div>

        <div className="flex items-center gap-8">
          <button className="px-6 py-2.5 bg-[#006747] text-white rounded-full text-sm font-medium hover:bg-[#005038] transition-colors">
            Study Groups
          </button>
          <button className="text-sm font-medium text-gray-700 hover:text-[#006747] transition-colors">
            Mentorship
          </button>
          <button className="text-sm font-medium text-gray-700 hover:text-[#006747] transition-colors">
            Marketplace
          </button>
          <button className="text-sm font-medium text-gray-700 hover:text-[#006747] transition-colors">
            Events
          </button>
        </div>

        <div className="flex space-x-4">
          <SignedOut>
            <SignInButton>
              <Button variant="outline">Sign In</Button>
            </SignInButton>
            <SignUpButton>
              <Button>Sign Up</Button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 pt-16 pb-24">
        <div className="text-center mb-12">
          <h1 className="text-7xl font-bold leading-tight mb-6 text-[#006747]">
            Connect, Collaborate,
            <br />
            and Grow with the Herd
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-10">
            Join the ultimate platform for students and alumni to share
            resources,
            <br />
            find mentors, and discover campus events.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="px-8 py-3.5 bg-[#006747] text-white rounded-full text-sm font-medium hover:bg-[#005038] transition-colors">
              Get Started
            </button>
            <button className="px-8 py-3.5 bg-white text-[#006747] rounded-full text-sm font-medium border-2 border-[#006747] hover:bg-[#006747] hover:text-white transition-colors">
              Browse Groups
            </button>
          </div>
        </div>

        {/* Meet Your Community Section */}
        <div className="mt-20 mb-8">
          <h2 className="text-4xl font-bold text-[#006747] text-center mb-2">
            Meet Your Community
          </h2>
          <p className="text-gray-600 text-center">
            Connect with students and alumni who share your passions
          </p>
        </div>

        <div className="grid grid-cols-4 gap-5 mt-16">
          <div className="rounded-3xl overflow-hidden bg-[#006747] aspect-[3/4] relative group cursor-pointer hover:scale-[1.02] transition-transform duration-300">
            <img
              src="https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Student mentor"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#006747] to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-white text-xl font-semibold mb-1">
                Sarah Johnson
              </h3>
              <p className="text-white/90 text-sm mb-1">Computer Science '25</p>
              <button className="mt-2 px-4 py-1.5 bg-white text-[#006747] rounded-full text-xs font-medium hover:bg-gray-100 transition-colors">
                Connect
              </button>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden bg-[#006747]/20 aspect-[3/4] relative group cursor-pointer hover:scale-[1.02] transition-transform duration-300">
            <img
              src="https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Alumni mentor"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#006747] to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-white text-xl font-semibold mb-1">
                Michael Chen
              </h3>
              <p className="text-white/90 text-sm mb-1">Business Alumni '20</p>
              <p className="text-white/80 text-xs mb-2">
                Marketing Manager at Tech Co
              </p>
              <button className="px-4 py-1.5 bg-white text-[#006747] rounded-full text-xs font-medium hover:bg-gray-100 transition-colors">
                Request Mentorship
              </button>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden bg-[#006747] aspect-[3/4] relative group cursor-pointer hover:scale-[1.02] transition-transform duration-300">
            <img
              src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Study group"
              className="w-full h-full object-cover opacity-80"
            />
            <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
              <Play className="w-7 h-7 text-[#006747] ml-1" fill="#006747" />
            </button>
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white text-sm font-medium">
                Watch: How to Find Your Study Group
              </p>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden bg-[#006747]/30 aspect-[3/4] relative group cursor-pointer hover:scale-[1.02] transition-transform duration-300">
            <img
              src="https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Student leader"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#006747] to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-white text-xl font-semibold mb-1">
                Emily Rodriguez
              </h3>
              <p className="text-white/90 text-sm mb-1">Engineering '24</p>
              <button className="mt-2 px-4 py-1.5 bg-white text-[#006747] rounded-full text-xs font-medium hover:bg-gray-100 transition-colors">
                Connect
              </button>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden bg-[#006747]/20 aspect-[3/4] relative col-span-1 group cursor-pointer hover:scale-[1.02] transition-transform duration-300">
            <img
              src="https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Campus event"
              className="w-full h-full object-cover"
            />
            <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
              <Play className="w-7 h-7 text-[#006747] ml-1" fill="#006747" />
            </button>
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white text-sm font-medium">
                Campus Events Highlights
              </p>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden bg-[#006747] aspect-[3/4] relative group cursor-pointer hover:scale-[1.02] transition-transform duration-300">
            <img
              src="https://images.pexels.com/photos/1035685/pexels-photo-1035685.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Active users"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#006747] to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <div className="text-white text-5xl font-bold mb-1">5,000+</div>
              <p className="text-white/90 text-sm">Active Students & Alumni</p>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden bg-[#006747]/40 aspect-[3/4] relative col-span-2 group cursor-pointer hover:scale-[1.02] transition-transform duration-300">
            <img
              src="https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Featured connection"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#006747]/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <h3 className="text-white text-2xl font-semibold mb-2">
                David Thompson
              </h3>
              <p className="text-white/90 text-base mb-1">
                Alumni '18 - Software Engineer
              </p>
              <p className="text-white/80 text-sm mb-3">
                Available for mentorship in Tech Career Paths
              </p>
              <button className="px-6 py-3 bg-white rounded-full text-sm font-medium flex items-center gap-2 hover:bg-gray-100 transition-colors text-[#006747]">
                View Profile
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
            <div className="absolute bottom-6 right-6 flex items-center gap-3">
              <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <Heart className="w-5 h-5 text-white" />
              </button>
              <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <Volume2 className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-24 grid grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 border-2 border-[#006747]/20 hover:border-[#006747] transition-colors">
            <div className="w-12 h-12 bg-[#006747] rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-[#006747] mb-3">
              Study Groups
            </h3>
            <p className="text-gray-600">
              Find peers in your major for study sessions and collaborate on
              projects together.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border-2 border-[#006747]/20 hover:border-[#006747] transition-colors">
            <div className="w-12 h-12 bg-[#006747] rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-[#006747] mb-3">
              Mentorship
            </h3>
            <p className="text-gray-600">
              Connect with alumni working in your dream field and get career
              guidance.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border-2 border-[#006747]/20 hover:border-[#006747] transition-colors">
            <div className="w-12 h-12 bg-[#006747] rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-[#006747] mb-3">
              Marketplace
            </h3>
            <p className="text-gray-600">
              Buy and sell textbooks or dorm supplies safely within the campus
              community.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
