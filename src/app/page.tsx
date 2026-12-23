import HowItWorks from "@/components/HowItWorks";
import TerminalOverlay from "@/components/TerminalOverlay";
import { Button } from "@/components/ui/button";
import UserPrograms from "@/components/UserPrograms";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-screen text-foreground overflow-hidden">
      <section className="relative z-10 py-10 md:py-16 flex-grow">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative">
            <div className="absolute -top-10 left-0 w-40 h-40 border-l-2 border-t-2 hidden lg:block" />

            <div className="lg:col-span-7 space-y-8 relative">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                <div>
                  <span className="text-foreground">Transform</span>
                </div>
                <div>
                  <span className="text-primary">Your Body</span>
                </div>
                <div className="pt-2">
                  <span className="text-foreground">With Advanced</span>
                </div>
                <div className="pt-2">
                  <span className="text-foreground">AI</span>
                  <span className="text-primary"> Technology</span>
                </div>
              </h1>

              <div className="h-px w-full bg-gradient-to-r from-primary via-secondary to-primary opacity-50"></div>

              <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
                Talk with your AI fitness coach to get a personalized diet plan and workout
                routine designed around your goals, schedule, and limitations.
              </p>

              <div className="flex flex-wrap items-center gap-6 sm:gap-10 py-2 font-mono">
                <div className="flex flex-col">
                  <div className="text-2xl text-primary">Voice</div>
                  <div className="text-xs uppercase tracking-wider">COACHING</div>
                </div>
                <div className="hidden sm:block h-12 w-px bg-gradient-to-b from-transparent via-border to-transparent"></div>
                <div className="flex flex-col">
                  <div className="text-2xl text-primary">3 min</div>
                  <div className="text-xs uppercase tracking-wider">TO A PLAN</div>
                </div>
                <div className="hidden sm:block h-12 w-px bg-gradient-to-b from-transparent via-border to-transparent"></div>
                <div className="flex flex-col">
                  <div className="text-2xl text-primary">Custom</div>
                  <div className="text-xs uppercase tracking-wider">WORKOUT + DIET</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Button
                  size="lg"
                  asChild
                  className="overflow-hidden bg-primary text-primary-foreground px-8 py-6 text-lg font-medium"
                >
                  <Link href={"/generate-program"} className="flex items-center font-mono">
                    Build Your Program
                    <ArrowRightIcon className="ml-2 size-5" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-4 pointer-events-none hidden sm:block">
                <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-border" />
                <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-border" />
                <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-border" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-border" />
              </div>

              <div className="relative aspect-[4/5] max-w-lg mx-auto">
                <div className="relative overflow-hidden rounded-lg bg-cyber-black h-full">
                  <img
                    src="/hero-ai3.png"
                    alt="GetFit.ai professional fitness coach"
                    className="size-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                </div>

                <TerminalOverlay />
              </div>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />
      <UserPrograms />
    </div>
  );
};
export default HomePage;
