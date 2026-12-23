"use client";

import { Button } from "@/components/ui/button";
import { useClerk, useSignIn, useUser } from "@clerk/nextjs";
import { useState } from "react";

type ClerkSession = {
  id: string;
  status: string;
  user?: { id: string } | null;
};

const DemoUserButton = ({
  className,
  redirectTo = "/generate-program",
  label = "Demo User",
}: {
  className?: string;
  redirectTo?: string;
  label?: string;
}) => {
  const { isSignedIn } = useUser();
  const { isLoaded, signIn, setActive } = useSignIn();
  const clerk = useClerk();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getActiveSessions = () =>
    ((clerk.client?.sessions || []) as ClerkSession[]).filter(
      (session) => session.status === "active"
    );

  const activateSession = async (sessionId: string) => {
    if (!setActive) {
      throw new Error("Clerk is not ready");
    }

    await setActive({ session: sessionId });
    window.location.assign(redirectTo);
  };

  const completeTicketSignIn = async (ticket: string) => {
    if (!signIn) {
      throw new Error("Clerk is not ready");
    }

    const result = await signIn.create({
      strategy: "ticket",
      ticket,
    });

    if (result.status !== "complete" || !result.createdSessionId) {
      throw new Error("Demo sign-in could not be completed");
    }

    await activateSession(result.createdSessionId);
  };

  const handleDemoLogin = async () => {
    if (!isLoaded || !signIn) return;

    try {
      setLoading(true);
      setError(null);

      if (isSignedIn) {
        window.location.assign(redirectTo);
        return;
      }

      const response = await fetch("/api/demo-login", { method: "POST" });
      const data = await response.json();

      if (!response.ok || !data.token) {
        throw new Error(data.error || "Demo sign-in failed");
      }

      const activeSessions = getActiveSessions();
      const demoSession = data.userId
        ? activeSessions.find((session) => session.user?.id === data.userId)
        : undefined;

      if (demoSession) {
        await activateSession(demoSession.id);
        return;
      }

      if (activeSessions.length > 0) {
        await clerk.client?.removeSessions();
      }

      try {
        await completeTicketSignIn(data.token);
      } catch (err) {
        const clerkError = err as { errors?: { code?: string }[] };
        if (clerkError.errors?.[0]?.code !== "session_exists") {
          throw err;
        }

        const recoveredSession = getActiveSessions().find(
          (session) => !data.userId || session.user?.id === data.userId
        );

        if (!recoveredSession) {
          throw err;
        }

        await activateSession(recoveredSession.id);
      }
    } catch (err) {
      console.error(err);
      setError("Demo sign-in is unavailable right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <Button
        type="button"
        variant="outline"
        onClick={handleDemoLogin}
        disabled={loading || !isLoaded}
        className={className}
      >
        {loading ? "Signing in..." : label}
      </Button>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
};

export default DemoUserButton;
