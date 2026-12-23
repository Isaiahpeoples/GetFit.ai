import InfoPage from "@/components/InfoPage";
import Link from "next/link";

const ContactPage = () => {
  return (
    <InfoPage eyebrow="Contact" title="Need help with GetFit.ai?">
      <p>
        For account, plan, or voice-session issues, start on the{" "}
        <Link href="/help" className="text-primary hover:underline">
          Help
        </Link>{" "}
        page. Most setup questions are covered there.
      </p>
      <p>
        If you are reviewing this project, you can also open the{" "}
        <Link href="/generate-program" className="text-primary hover:underline">
          program generator
        </Link>{" "}
        and walk through the coaching flow directly.
      </p>
    </InfoPage>
  );
};

export default ContactPage;
