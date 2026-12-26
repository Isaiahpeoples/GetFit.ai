<p align="center">
  <img src="https://online-project-images.s3.us-east-2.amazonaws.com/getfit/GetFit.ai.svg" height="55%" width="55%" alt="GetFit.ai Logo"/>
</p>

<div align="center" id="toc">
<ul style="list-style: none">
<summary>
 <h1>GetFit.ai</h1>
</summary>
</ul>
</div>

<div align="center">

[![Built With](https://img.shields.io/badge/Built_with-Next.js-brightgreen)](https://nextjs.org/)
[![Gemini AI](https://img.shields.io/badge/AI-Gemini_AI-brightgreen)](https://ai.google.dev/gemini-api)
[![Clerk Auth](https://img.shields.io/badge/Auth-Clerk-brightgreen)](https://clerk.com/)
[![Voice Enabled](https://img.shields.io/badge/Voice_Via-Vapi-brightgreen)](https://vapi.ai/)
[![Convex](https://img.shields.io/badge/Database-Convex-brightgreen)](https://convex.dev)

[![Version](https://img.shields.io/badge/version-1.0.0-brightgreen.svg)](https://github.com/Isaiahpeoples/GetFit.ai)
[![Live](https://img.shields.io/badge/Live-Preview-brightgreen)](https://get-fit-ai.vercel.app/)

</div>
<br/>

## 💡 Project Overview

**GetFit.ai** is a modern AI-powered fitness assistant that offers personalized workouts, diet plans, and real-time voice coaching. Built with **Next.js**, **Tailwind CSS**, **Vapi**, and **Gemini AI**, it allows users to converse naturally with an AI agent to receive custom health and fitness programs—all with responsive design and seamless authentication.

The voice coach is a Vapi assistant defined in the app. After the call collects intake details, Convex generates the workout and meal plan with Gemini and saves it to the signed-in account.

<br/>

## 🚀 Technologies Used

| Technology     	| Description                                                                        	|
|--------------------|----------------------------------------------------------------------------------------|
| **Next.js**    	| ⚛️ React framework for full-stack application and routing.                         	|
| **Tailwind CSS**   | 🎨 Utility-first CSS framework for styling.                                         	|
| **Shadcn UI**  	| 🧩 Prebuilt UI components integrated with Tailwind CSS.                            	|
| **Clerk**      	| 🔐 Authentication system with social login options.                               	|
| **Vapi**       	| 🗣️ AI-powered voice interface for conversation-based interactions.                 	|
| **Convex**     	| ⚡ Real-time backend and database for program storage.                             	|
| **Gemini AI**  	| 🧠 LLM used for creating personalized workout and meal plans.                      	|

<br/>

## 📸 Project Screenshot

![GetFit.ai Preview](https://online-project-images.s3.us-east-2.amazonaws.com/getfit/GetFit-1.png)

*A voice-first fitness assistant powered by AI, showing personalized programs and coaching interface.*

<br/>

## 📑 Key Features

- 🎤 **Voice-Based AI Coaching** – Talk with the GetFit coach about age, height, weight, injuries, schedule, goals, and diet.
- 🏋️ **Custom Workouts** – Personalized plans based on user input, goals, and injuries.
- 🥗 **Smart Meal Plans** – Tailored to dietary needs, allergies, and preferences.
- 🔐 **Clerk Authentication** – Secure user login via Google, GitHub, or email/password.
- 👤 **Demo User** – One-click demo sign-in from the navigation bar.
- 📋 **Program Management** – View saved plans, switch the active plan, and delete plans from Profile.
- 📱 **Fully Responsive** – Optimized layout across phones, tablets, and desktops.

<br/>

## 🔧 Installation & Setup 🔧

1. **Clone the repository**:
```bash
git clone https://github.com/Isaiahpeoples/GetFit.ai.git
cd GetFit.ai
```

2. **Install dependencies**:
```bash
npm install
```

3. **Environment variables**: create `.env.local` with the Next.js keys below.

```js
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Clerk Redirect URLs
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Optional demo account
DEMO_USER_EMAIL=demo@getfit.ai

# Vapi Voice AI
NEXT_PUBLIC_VAPI_API_KEY=

# Convex Database
CONVEX_DEPLOYMENT=
NEXT_PUBLIC_CONVEX_URL=
```

4. **Convex environment variables**: set these on the Convex deployment. Gemini and the Clerk webhook run in Convex, not in the Next.js app.

```bash
npx convex env set GEMINI_API_KEY=your_gemini_key
npx convex env set CLERK_WEBHOOK_SECRET=your_clerk_webhook_secret
```

`VAPI_SERVER_SECRET` is optional. If it is set in Convex, the plan-generation endpoint requires the same secret from Vapi.

5. **Start Convex**, then start the Next.js app:

```bash
npx convex dev
```

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the homepage by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Geist.

<br/>

## 🎙️ Voice Coach Setup

Vapi workflows are retired, so GetFit.ai starts a Vapi assistant from `src/lib/fitnessCoach.ts`. A workflow ID is no longer required.

1. Create a Vapi account and copy the **public** API key into `NEXT_PUBLIC_VAPI_API_KEY`.
2. Add credits in the Vapi dashboard. Calls use the account wallet.
3. Allow microphone access when the browser asks.
4. Sign in, open **Generate**, and click **Start Call**.

During the call, the coach collects:

- Age
- Height
- Weight
- Injuries or limitations
- Workout days
- Fitness goal
- Fitness level
- Dietary restrictions

When those answers are complete, Vapi calls the Convex HTTP endpoint `/vapi/generate-program`. Convex generates the plans with Gemini and saves them to Profile.

<br/>

## 📋 Plans

Each completed coaching call saves a new plan and marks it active. Profile lists every saved plan for the signed-in account.

- Select a plan to view its workout and diet details.
- Use **Delete Plan** to remove the plan currently on screen.
- If the active plan is deleted and another plan remains, the newest remaining plan becomes active.

<br/>

## 📂 Project Structure 📂

- **`src/app`**: Next.js routes and API endpoints, including demo sign-in
- **`src/components`**: UI components and forms
- **`src/lib`**: Voice coach, Vapi client, helpers, and auth styling
- **`convex`**: Convex schema, plan storage, Clerk webhook, and Vapi plan-generation endpoint
- **`public`**: Static assets and images

<br/>

## 📌 Learn More 📌

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Vapi Documentation](https://docs.vapi.ai)
- [Convex Documentation](https://docs.convex.dev)
- [Gemini AI Documentation](https://ai.google.dev/gemini-api)

<br/>

## 🌐 Live Demo

Check out the live version:  
👉 [GetFit.ai Live Demo](https://get-fit-ai.vercel.app/)

<br/>

### ⭐️ Support ⭐️
If you found this project helpful or interesting, please give it a ⭐️! Your support helps to grow the project and boosts visibility. Thank you!