import { MessageCircleIcon, ClipboardListIcon, UserRoundIcon } from "lucide-react";

const STEPS = [
  {
    icon: MessageCircleIcon,
    title: "Talk with your coach",
    description:
      "Have a short voice conversation about your goals, schedule, equipment, and any injuries.",
  },
  {
    icon: ClipboardListIcon,
    title: "Get a custom plan",
    description:
      "GetFit.ai builds a workout routine and meal plan around the details you share.",
  },
  {
    icon: UserRoundIcon,
    title: "Follow it from your profile",
    description:
      "Review your active plan, switch between saved programs, and generate a new one anytime.",
  },
];

const HowItWorks = () => {
  return (
    <section className="relative z-10 pb-8">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-10">
          <p className="text-sm font-medium text-primary mb-3">How it works</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            From conversation to a plan you can follow
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((step, index) => (
            <div
              key={step.title}
              className="relative bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-md bg-primary/10 text-primary">
                  <step.icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  0{index + 1}
                </span>
              </div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
