import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { Button } from "./ui/button";
import Link from "next/link";

function Navbar() {
  return (
    <div className="p-4 flex items-center space-x-4 justify-between">
      <Link
        href="/"
        className="text-3xl font-bold hover:text-[#006747] transition-colors"
      >
        BullsConnect
      </Link>
      <div className="flex items-center space-x-4">
        <SignedIn>
          <Link href="/matches">
            <Button
              variant="outline"
              className="border-[#006747] text-[#006747] hover:bg-[#006747]/10"
            >
              Top Matches
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button
              variant="outline"
              className="border-[#006747] text-[#006747] hover:bg-[#006747]/10"
            >
              Find Friends
            </Button>
          </Link>
        </SignedIn>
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
    </div>
  );
}
export default Navbar;
