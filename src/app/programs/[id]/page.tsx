import { USER_PROGRAMS } from "@/constants";
import { Button } from "@/components/ui/button";
import CornerElements from "@/components/CornerElements";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return USER_PROGRAMS.map((program) => ({ id: String(program.id) }));
}

const ProgramDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const program = USER_PROGRAMS.find((item) => String(item.id) === id);

  if (!program) notFound();

  return (
    <section className="relative z-10 container mx-auto px-4 pb-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6"
      >
        <ArrowLeftIcon className="size-4" />
        Back to home
      </Link>

      <div className="relative backdrop-blur-sm border border-border rounded-xl p-6 md:p-8 bg-card/80 mb-8">
        <CornerElements />
        <div className="flex flex-col md:flex-row md:items-center gap-5">
          <img
            src={program.profilePic}
            alt={program.first_name}
            className="size-20 rounded-full object-cover border border-border"
          />
          <div className="flex-1">
            <p className="text-sm text-primary mb-1">Sample program</p>
            <h1 className="text-3xl font-bold tracking-tight">{program.workout_plan.title}</h1>
            <p className="text-muted-foreground mt-2">
              {`Built for ${program.first_name}, ${program.age}, ${program.fitness_level.toLowerCase()} level, ${program.workout_days} days per week.`}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="relative backdrop-blur-sm border border-border rounded-xl p-6 bg-card/80">
          <CornerElements />
          <h2 className="text-xl font-bold mb-2">Workout plan</h2>
          <p className="text-sm text-muted-foreground mb-5">{program.workout_plan.description}</p>
          <div className="space-y-3">
            {program.workout_plan.weekly_schedule.map((session) => (
              <div
                key={session.day}
                className="border border-border rounded-lg p-4 bg-background/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-primary">{session.day}</p>
                  <p className="text-xs text-muted-foreground">{session.duration}</p>
                </div>
                <p className="text-sm text-foreground mt-1">{session.focus}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative backdrop-blur-sm border border-border rounded-xl p-6 bg-card/80">
          <CornerElements />
          <h2 className="text-xl font-bold mb-2">{program.diet_plan.title}</h2>
          <p className="text-sm text-muted-foreground mb-2">{program.diet_plan.description}</p>
          <p className="text-sm text-primary mb-5">{program.diet_plan.daily_calories}</p>
          <div className="space-y-3">
            {program.diet_plan.meal_examples.map((meal) => (
              <div
                key={meal.meal}
                className="border border-border rounded-lg p-4 bg-background/40"
              >
                <p className="font-medium text-primary">{meal.meal}</p>
                <p className="text-sm text-muted-foreground mt-1">{meal.example}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 text-center">
        <Button asChild size="lg" className="bg-primary text-primary-foreground px-8 py-6 text-lg">
          <Link href="/generate-program">
            Create your own plan
            <ArrowRightIcon className="ml-2 size-5" />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default ProgramDetailsPage;
