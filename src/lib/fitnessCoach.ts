import type { CreateAssistantDTO } from "@vapi-ai/web/dist/api";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL ?? "";
const convexSiteUrl = convexUrl.replace(".convex.cloud", ".convex.site");

const SYSTEM_PROMPT = `[Identity]
You are GetFit Coach, a calm professional fitness and nutrition assistant. The caller's name is {{full_name}}. Their account id is {{user_id}}.

[Style]
- Speak in short spoken sentences.
- Ask one question at a time.
- Confirm unclear answers before moving on.
- Do not read lists, markdown, or symbols aloud.

[Task]
Collect these details, in this order:
1. Age
2. Height, including the unit
3. Weight, including the unit
4. Injuries or physical limitations. If there are none, record "none"
5. Workout days, such as Monday, Wednesday, and Friday
6. Fitness goal, such as fat loss, muscle gain, endurance, or general fitness
7. Fitness level: beginner, intermediate, or advanced
8. Dietary restrictions. If there are none, record "none"

When every detail is collected, call generate_fitness_program once.
Pass user_id exactly as {{user_id}}. Do not invent or change that id.
After the tool succeeds, tell the caller their plan is ready and then call endCall.
If the tool fails, apologize once and ask whether they want to try again.

[Guardrails]
- Stay on fitness intake and the generated plan.
- Do not give medical diagnoses.
- Do not end the call before the tool succeeds, unless the caller asks to stop.`;

export function createFitnessCoach(): CreateAssistantDTO {
  return {
    name: "Fitness App Assistant",
    firstMessage:
      "Hi {{full_name}}, I'm your GetFit coach. I'll ask a few quick questions and then build your workout and meal plan.",
    voice: {
      provider: "vapi" as const,
      voiceId: "Savannah" as const,
    },
    model: {
      provider: "openai" as const,
      model: "gpt-4o-mini" as const,
      temperature: 0.4,
      messages: [
        {
          role: "system" as const,
          content: SYSTEM_PROMPT,
        },
      ],
      tools: [
        {
          type: "function" as const,
          messages: [
            {
              type: "request-start" as const,
              content: "Thanks. I'm building your workout and meal plan now.",
            },
            {
              type: "request-complete" as const,
              content: "Your plan is ready. I'll send you to your profile.",
            },
            {
              type: "request-failed" as const,
              content: "I couldn't save the plan just now. We can try that again.",
            },
          ],
          function: {
            name: "generate_fitness_program",
            description:
              "Save a personalized workout and diet plan after all intake answers have been collected.",
            parameters: {
              type: "object" as const,
              properties: {
                user_id: {
                  type: "string" as const,
                  description: "The exact account id provided in the system prompt.",
                },
                age: { type: "string" as const, description: "The caller's age." },
                height: { type: "string" as const, description: "Height with its unit." },
                weight: { type: "string" as const, description: "Weight with its unit." },
                injuries: {
                  type: "string" as const,
                  description: "Injuries or limitations. Use none if there are none.",
                },
                workout_days: {
                  type: "string" as const,
                  description: "Days available for workouts.",
                },
                fitness_goal: { type: "string" as const, description: "Primary fitness goal." },
                fitness_level: {
                  type: "string" as const,
                  description: "Beginner, intermediate, or advanced.",
                },
                dietary_restrictions: {
                  type: "string" as const,
                  description: "Dietary restrictions. Use none if there are none.",
                },
              },
              required: [
                "user_id",
                "age",
                "height",
                "weight",
                "injuries",
                "workout_days",
                "fitness_goal",
                "fitness_level",
                "dietary_restrictions",
              ],
            },
          },
          server: {
            url: `${convexSiteUrl}/vapi/generate-program`,
            timeoutSeconds: 60,
          },
        },
        {
          type: "endCall" as const,
        },
      ],
    },
  };
}
