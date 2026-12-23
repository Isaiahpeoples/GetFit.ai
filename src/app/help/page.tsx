import InfoPage from "@/components/InfoPage";
import Link from "next/link";

const HelpPage = () => {
  return (
    <InfoPage eyebrow="Help" title="Common questions">
      <div>
        <h2 className="text-foreground font-semibold mb-1">How do I create a plan?</h2>
        <p>
          Sign in, open Generate, and start a call with the coach. Answer the questions about
          your goals and routine, then review the saved plan on your profile.
        </p>
      </div>
      <div>
        <h2 className="text-foreground font-semibold mb-1">Can I create more than one plan?</h2>
        <p>
          Yes. Each completed conversation can save a new program. Your latest plan is marked
          active, and you can switch between saved plans on the profile page.
        </p>
      </div>
      <div>
        <h2 className="text-foreground font-semibold mb-1">What if the call fails?</h2>
        <p>
          Check microphone permissions, refresh the page, and start the call again. If you still
          need help, visit the{" "}
          <Link href="/contact" className="text-primary hover:underline">
            contact page
          </Link>
          .
        </p>
      </div>
    </InfoPage>
  );
};

export default HelpPage;
