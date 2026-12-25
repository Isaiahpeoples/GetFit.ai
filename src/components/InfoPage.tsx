import CornerElements from "@/components/CornerElements";

const InfoPage = ({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <section className="relative z-10 container mx-auto px-4 pb-24 flex-1">
      <div className="relative max-w-3xl mx-auto backdrop-blur-sm border border-border rounded-xl p-8 md:p-10 bg-card/80">
        <CornerElements />
        <p className="text-sm font-medium text-primary mb-3">{eyebrow}</p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">{title}</h1>
        <div className="space-y-4 text-muted-foreground leading-relaxed">{children}</div>
      </div>
    </section>
  );
};

export default InfoPage;
