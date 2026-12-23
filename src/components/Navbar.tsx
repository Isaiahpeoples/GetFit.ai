"use client";

import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import { DumbbellIcon, HomeIcon, MenuIcon, UserIcon, XIcon, ZapIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "./ui/button";
import DemoUserButton from "./DemoUserButton";

const Navbar = () => {
  const { isSignedIn } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-md border-b border-border py-3">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2" onClick={closeMenu}>
          <div className="p-1 bg-primary/10 rounded">
            <ZapIcon className="w-4 h-4 text-primary" />
          </div>
          <span className="text-xl font-bold font-mono">
            Get<span className="text-primary">Fit</span>.ai
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-5">
          {isSignedIn ? (
            <>
              <Link
                href="/"
                className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors"
              >
                <HomeIcon size={16} />
                <span>Home</span>
              </Link>

              <Link
                href="/generate-program"
                className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors"
              >
                <DumbbellIcon size={16} />
                <span>Generate</span>
              </Link>

              <Link
                href="/profile"
                className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors"
              >
                <UserIcon size={16} />
                <span>Profile</span>
              </Link>
              <Button
                asChild
                variant="outline"
                className="ml-2 border-primary/50 text-primary hover:text-white hover:bg-primary/10"
              >
                <Link href="/generate-program">Get Started</Link>
              </Button>
              <UserButton />
            </>
          ) : (
            <>
              <SignInButton>
                <Button
                  variant={"outline"}
                  className="border-primary/50 text-primary hover:text-white hover:bg-primary/10"
                >
                  Sign In
                </Button>
              </SignInButton>

              <DemoUserButton className="border-primary/50 text-primary hover:text-white hover:bg-primary/10" />

              <SignUpButton>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Sign Up
                </Button>
              </SignUpButton>
            </>
          )}
        </nav>

        <div className="flex md:hidden items-center gap-3">
          {isSignedIn && <UserButton />}
          <button
            type="button"
            className="p-2 rounded-md border border-border text-foreground"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <XIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 px-4 py-4">
          <div className="container mx-auto flex flex-col gap-3">
            {isSignedIn ? (
              <>
                <Link href="/" className="py-2 text-sm hover:text-primary" onClick={closeMenu}>
                  Home
                </Link>
                <Link
                  href="/generate-program"
                  className="py-2 text-sm hover:text-primary"
                  onClick={closeMenu}
                >
                  Generate
                </Link>
                <Link
                  href="/profile"
                  className="py-2 text-sm hover:text-primary"
                  onClick={closeMenu}
                >
                  Profile
                </Link>
              </>
            ) : (
              <>
                <SignInButton>
                  <Button
                    variant="outline"
                    className="w-full border-primary/50 text-primary hover:text-white hover:bg-primary/10"
                    onClick={closeMenu}
                  >
                    Sign In
                  </Button>
                </SignInButton>
                <DemoUserButton className="w-full border-primary/50 text-primary hover:text-white hover:bg-primary/10" />
                <SignUpButton>
                  <Button
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={closeMenu}
                  >
                    Sign Up
                  </Button>
                </SignUpButton>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
export default Navbar;
