export const clerkAppearance = {
  variables: {
    colorPrimary: "#18f28c",
    colorBackground: "#111827",
    colorText: "#f2f2f2",
    colorTextSecondary: "#94a3b8",
    colorInputBackground: "#0a0c14",
    colorInputText: "#f2f2f2",
    colorNeutral: "#f2f2f2",
    borderRadius: "0.75rem",
  },
  elements: {
    card: "bg-[#111827] border border-[rgba(24,206,242,0.2)] shadow-none",
    headerTitle: "text-[#f2f2f2]",
    headerSubtitle: "text-[#94a3b8]",
    socialButtonsBlockButton:
      "border border-[rgba(24,206,242,0.2)] bg-[#0a0c14] text-[#f2f2f2] hover:bg-[#1e293b]",
    formButtonPrimary: "bg-[#18f28c] text-[#0a0c14] hover:bg-[#10bd6c]",
    footerActionLink: "text-[#18f28c] hover:text-[#38f88e]",
    identityPreviewEditButton: "text-[#18f28c]",
    formFieldInput:
      "bg-[#0a0c14] border-[rgba(24,206,242,0.2)] text-[#f2f2f2]",
    dividerLine: "bg-[rgba(24,206,242,0.2)]",
    dividerText: "text-[#94a3b8]",
  },
};

export const clerkLocalization = {
  signIn: {
    start: {
      title: "Sign in to GetFit.ai",
      subtitle: "Welcome back. Sign in to build your program.",
    },
  },
  signUp: {
    start: {
      title: "Create your GetFit.ai account",
      subtitle: "Start a personalized workout and meal plan.",
    },
  },
};
