import { SignUp } from "@clerk/nextjs";

const SignUpPage = () => {
  return (
    <main className="flex min-h-[calc(100vh-12rem)] w-full items-center justify-center px-4 pb-16">
      <SignUp />
    </main>
  );
};
export default SignUpPage;
