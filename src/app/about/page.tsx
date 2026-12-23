import InfoPage from "@/components/InfoPage";

const AboutPage = () => {
  return (
    <InfoPage eyebrow="About" title="A fitness coach you can talk to">
      <p>
        GetFit.ai helps you build a workout and meal plan through a short voice conversation.
        Share your goals, schedule, equipment, injuries, and dietary needs, then review the
        generated plan from your profile.
      </p>
      <p>
        The assistant is designed for everyday training support. It is not a substitute for
        medical advice, diagnosis, or treatment from a qualified professional.
      </p>
    </InfoPage>
  );
};

export default AboutPage;
