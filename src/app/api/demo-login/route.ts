import { clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const DEMO_USER_EMAIL = process.env.DEMO_USER_EMAIL || "demo@getfit.ai";

export async function POST() {
  try {
    const client = await clerkClient();
    const users = await client.users.getUserList({
      emailAddress: [DEMO_USER_EMAIL],
      limit: 1,
    });

    const demoUser = users.data[0];
    if (!demoUser) {
      return NextResponse.json(
        { error: "Demo account is not configured yet." },
        { status: 503 }
      );
    }

    const signInToken = await client.signInTokens.createSignInToken({
      userId: demoUser.id,
      expiresInSeconds: 60,
    });

    return NextResponse.json({ token: signInToken.token, userId: demoUser.id });
  } catch (error) {
    console.error("Failed to create demo sign-in token:", error);
    return NextResponse.json(
      { error: "Unable to start the demo session." },
      { status: 500 }
    );
  }
}
