import { SignIn } from "@clerk/nextjs";

const SignInPage = () => {
  return (
    <main className="flex min-h-[calc(100vh-12rem)] w-full items-center justify-center px-4 pb-16">
      <SignIn />
    </main>
  );
};
export default SignInPage;
