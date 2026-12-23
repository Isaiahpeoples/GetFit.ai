import InfoPage from "@/components/InfoPage";

const PrivacyPage = () => {
  return (
    <InfoPage eyebrow="Privacy" title="How your information is used">
      <p>
        GetFit.ai uses your account details to sign you in and save the fitness programs you
        generate. Voice conversations are used to collect the information needed for your
        workout and meal plan.
      </p>
      <p>
        Authentication is handled by Clerk, program data is stored in Convex, and plan
        generation uses the details you share during the coaching session. Do not share
        sensitive medical information beyond what you are comfortable using to tailor a
        workout.
      </p>
    </InfoPage>
  );
};

export default PrivacyPage;
