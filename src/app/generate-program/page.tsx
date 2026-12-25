"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { createFitnessCoach } from "@/lib/fitnessCoach";
import { vapi } from "@/lib/vapi";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

function getErrorText(error: unknown): string {
  if (!error) return "";
  if (typeof error === "string") return error;
  if (error instanceof Error) return error.message;

  if (typeof error === "object") {
    const value = error as {
      message?: unknown;
      error?: { message?: unknown };
    };

    if (typeof value.error?.message === "string") return value.error.message;
    if (typeof value.message === "string") return value.message;

    try {
      return JSON.stringify(error);
    } catch {
      return String(error);
    }
  }

  return String(error);
}

function getCallErrorMessage(error: unknown) {
  const text = getErrorText(error);

  if (/wallet balance|purchase more credits|upgrade your plan/i.test(text)) {
    return "The voice coach cannot start because the Vapi account has no remaining credits.";
  }

  if (/workflows were retired/i.test(text)) {
    return "The saved Vapi workflow is retired. Refresh the page and start the call again.";
  }

  if (/microphone|permission|notallowed|notfound|audio input/i.test(text)) {
    return "The call could not be started. Check your microphone and try again.";
  }

  return text
    ? `The call could not be started. ${text}`
    : "The call could not be started. Please try again.";
}

const GenerateProgramPage = () => {
  const [callActive, setCallActive] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [messages, setMessages] = useState<{ content: string; role: string }[]>([]);
  const [callEnded, setCallEnded] = useState(false);
  const [callError, setCallError] = useState<string | null>(null);

  const { user } = useUser();
  const router = useRouter();

  const messageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const originalError = console.error;
    console.error = function (msg, ...args) {
      const text = [msg, ...args]
        .map((value) => {
          if (typeof value === "string") return value;
          try {
            return JSON.stringify(value);
          } catch {
            return String(value);
          }
        })
        .join(" ");

      if (/meeting has ended|daily-js version/i.test(text)) {
        return;
      }

      return originalError.call(console, msg, ...args);
    };

    return () => {
      console.error = originalError;
    };
  }, []);

  useEffect(() => {
    if (messageContainerRef.current) {
      messageContainerRef.current.scrollTop = messageContainerRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (callEnded) {
      const redirectTimer = setTimeout(() => {
        router.push("/profile");
      }, 1500);

      return () => clearTimeout(redirectTimer);
    }
  }, [callEnded, router]);

  useEffect(() => {
    const handleCallStart = () => {
      setConnecting(false);
      setCallActive(true);
      setCallEnded(false);
      setCallError(null);
    };

    const handleCallEnd = () => {
      setCallActive(false);
      setConnecting(false);
      setIsSpeaking(false);
      setCallEnded(true);
    };

    const handleSpeechStart = () => {
      setIsSpeaking(true);
    };

    const handleSpeechEnd = () => {
      setIsSpeaking(false);
    };

    const handleMessage = (message: { type?: string; transcriptType?: string; transcript?: string; role?: string }) => {
      if (message.type === "transcript" && message.transcriptType === "final" && message.transcript) {
        const newMessage = { content: message.transcript, role: message.role || "user" };
        setMessages((prev) => [...prev, newMessage]);
      }
    };

    const handleError = (error: unknown) => {
      const text = getErrorText(error);

      if (/meeting has ended|meeting ended|ejected|call ended/i.test(text)) {
        return;
      }

      setConnecting(false);
      setCallActive(false);
      setCallError(getCallErrorMessage(error));
    };

    vapi
      .on("call-start", handleCallStart)
      .on("call-end", handleCallEnd)
      .on("speech-start", handleSpeechStart)
      .on("speech-end", handleSpeechEnd)
      .on("message", handleMessage)
      .on("error", handleError);

    return () => {
      vapi
        .off("call-start", handleCallStart)
        .off("call-end", handleCallEnd)
        .off("speech-start", handleSpeechStart)
        .off("speech-end", handleSpeechEnd)
        .off("message", handleMessage)
        .off("error", handleError);
    };
  }, []);

  const toggleCall = async () => {
    if (callActive) vapi.stop();
    else {
      try {
        setConnecting(true);
        setMessages([]);
        setCallEnded(false);
        setCallError(null);

        const fullName = user?.firstName
          ? `${user.firstName} ${user.lastName || ""}`.trim()
          : "There";

        const call = await vapi.start(createFitnessCoach(), {
          variableValues: {
            full_name: fullName,
            user_id: user?.id,
          },
        });

        if (!call) {
          setConnecting(false);
          setCallError((current) => current ?? "The call could not be started. Please try again.");
        }
      } catch (error) {
        console.log("Failed to start call", error);
        vapi.stop();
        setConnecting(false);
        setCallError(getCallErrorMessage(error));
      }
    }
  };

  const userInitial = user?.firstName?.charAt(0) || user?.fullName?.charAt(0) || "Y";

  return (
    <div className="flex flex-col flex-1 text-foreground overflow-hidden pb-10">
      <div className="container mx-auto px-4 h-full max-w-5xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">
            <span>Generate Your </span>
            <span className="text-primary">Fitness Program</span>
          </h1>
          <p className="text-muted-foreground mt-2">
            Have a conversation with your AI coach to create a personalized plan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-card/90 backdrop-blur-sm border border-border overflow-hidden relative">
            <div className="aspect-video flex flex-col items-center justify-center p-6 relative">
              <div
                className={`absolute inset-0 ${
                  isSpeaking ? "opacity-30" : "opacity-0"
                } transition-opacity duration-300`}
              >
                <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex justify-center items-center h-20">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`mx-1 w-1 bg-primary rounded-full ${
                        isSpeaking ? "animate-sound-wave" : "h-2"
                      }`}
                      style={{
                        animationDelay: `${i * 0.1}s`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="relative size-32 mb-4">
                <div
                  className={`absolute inset-0 bg-primary opacity-10 rounded-full blur-lg ${
                    isSpeaking ? "animate-pulse" : ""
                  }`}
                />

                <div className="relative w-full h-full rounded-full bg-card flex items-center justify-center border border-border overflow-hidden">
                  <img
                    src="/ai-avatar.png"
                    alt="GetFit.ai coach"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <h2 className="text-xl font-bold text-foreground">GetFit Coach</h2>
              <p className="text-sm text-muted-foreground mt-1">Fitness & Diet Coach</p>

              <div
                className={`mt-4 flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border ${
                  isSpeaking ? "border-primary" : ""
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    isSpeaking ? "bg-primary animate-pulse" : "bg-muted"
                  }`}
                />

                <span className="text-xs text-muted-foreground">
                  {isSpeaking
                    ? "Speaking..."
                    : callActive
                      ? "Listening..."
                      : callEnded
                        ? "Redirecting to profile..."
                        : "Waiting..."}
                </span>
              </div>
            </div>
          </Card>

          <Card className={`bg-card/90 backdrop-blur-sm border overflow-hidden relative`}>
            <div className="aspect-video flex flex-col items-center justify-center p-6 relative">
              <div className="relative size-32 mb-4">
                {user?.imageUrl ? (
                  <img
                    src={user.imageUrl}
                    alt="User"
                    className="size-full object-cover rounded-full"
                  />
                ) : (
                  <div className="size-full rounded-full bg-primary/15 border border-border flex items-center justify-center">
                    <span className="text-3xl font-bold text-primary">{userInitial}</span>
                  </div>
                )}
              </div>

              <h2 className="text-xl font-bold text-foreground">You</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {user ? `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Member" : "Guest"}
              </p>

              <div className={`mt-4 flex items-center gap-2 px-3 py-1 rounded-full bg-card border`}>
                <div className={`w-2 h-2 rounded-full bg-muted`} />
                <span className="text-xs text-muted-foreground">Ready</span>
              </div>
            </div>
          </Card>
        </div>

        {messages.length > 0 && (
          <div
            ref={messageContainerRef}
            className="w-full bg-card/90 backdrop-blur-sm border border-border rounded-xl p-4 mb-8 h-64 overflow-y-auto transition-all duration-300 scroll-smooth"
          >
            <div className="space-y-3">
              {messages.map((msg, index) => (
                <div key={index} className="message-item animate-fadeIn">
                  <div className="font-semibold text-xs text-muted-foreground mb-1">
                    {msg.role === "assistant" ? "GetFit Coach" : "You"}:
                  </div>
                  <p className="text-foreground">{msg.content}</p>
                </div>
              ))}

              {callEnded && (
                <div className="message-item animate-fadeIn">
                  <div className="font-semibold text-xs text-primary mb-1">System:</div>
                  <p className="text-foreground">
                    Your fitness program has been created. Redirecting to your profile...
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {callError && (
          <p className="text-center text-sm text-destructive mb-4">{callError}</p>
        )}

        <div className="w-full flex justify-center gap-4">
          <Button
            className={`w-40 text-xl rounded-3xl ${
              callActive
                ? "bg-destructive hover:bg-destructive/90"
                : callEnded
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-primary hover:bg-primary/90"
            } text-white relative`}
            onClick={toggleCall}
            disabled={connecting || callEnded}
          >
            {connecting && (
              <span className="absolute inset-0 rounded-full animate-ping bg-primary/50 opacity-75"></span>
            )}

            <span>
              {callActive
                ? "End Call"
                : connecting
                  ? "Connecting..."
                  : callEnded
                    ? "View Profile"
                    : "Start Call"}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};
export default GenerateProgramPage;
