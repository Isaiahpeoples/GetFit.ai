import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight, Dumbbell, Sparkles, Users, AppleIcon } from "lucide-react";
import { USER_PROGRAMS } from "@/constants";

const UserPrograms = () => {
  return (
    <div className="w-full pb-24 pt-12 relative">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="bg-card/90 backdrop-blur-sm border border-border rounded-lg overflow-hidden mb-12">
          <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-background/70">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
              <span className="text-sm text-primary font-medium">Program Gallery</span>
            </div>
            <div className="text-sm text-muted-foreground">Featured Plans</div>
          </div>

          <div className="p-8 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="text-foreground">Sample </span>
              <span className="text-primary">Programs</span>
            </h2>

            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              See how GetFit.ai adapts workouts and meals to different goals, schedules, and
              dietary needs.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {USER_PROGRAMS.map((program) => (
            <Card
              key={program.id}
              className="h-full bg-card/90 backdrop-blur-sm border border-border hover:border-primary/50 transition-colors overflow-hidden gap-0 py-0"
            >
              <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-background/70">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span className="text-sm text-primary">Sample plan</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  {program.fitness_level}
                </div>
              </div>

              <CardHeader className="pt-6 px-5">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-16 w-16 rounded-full overflow-hidden border border-border">
                    <img
                      src={program.profilePic}
                      alt={`${program.first_name}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <CardTitle className="text-xl text-foreground">
                      {program.first_name}
                    </CardTitle>
                    <div className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                      <Users className="h-4 w-4" />
                      {program.age} yrs • {program.workout_days} days/week
                    </div>
                  </div>
                </div>

                <div className="px-3 py-1 bg-primary/10 rounded border border-primary/20 text-sm text-primary inline-flex items-center gap-2 w-fit">
                  <Sparkles className="h-4 w-4" />
                  {program.fitness_goal}
                </div>
              </CardHeader>

              <CardContent className="px-5 flex-1">
                <div className="space-y-5 pt-2">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-md bg-primary/10 text-primary mt-0.5">
                      <Dumbbell className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">
                        {program.workout_plan.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {program.equipment_access}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-md bg-secondary/10 text-secondary mt-0.5">
                      <AppleIcon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">
                        {program.diet_plan.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {program.diet_plan.daily_calories}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    {program.workout_plan.description}
                  </p>
                </div>
              </CardContent>

              <CardFooter className="px-5 py-4 border-t border-border mt-auto">
                <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href={`/programs/${program.id}`}>
                    View Program Details
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg"
            >
              <Link href="/generate-program">
                Generate Your Program
                <Sparkles className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          <p className="text-muted-foreground mt-4">
            Create a plan built around your own goals and schedule
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserPrograms;
