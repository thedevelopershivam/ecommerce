"use client";

import AuthLayout from "./AuthLayout";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Anchor from "../ui/Anchor";
import { BiLogoGmail } from "react-icons/bi";


function LoginWithGMail({href})
{
  return (
    <Anchor
      href={href}
      className="md:absolute bottom-4 left-0 right-0 flex justify-center shadow-lg text-red-700 w-[40px] h-[40px] bg-red-50 rounded-full mx-auto border border-red-200 hover:shadow-none"
    >
      <BiLogoGmail size={25} strokeWidth={0.1} />
    </Anchor>
  );
}


export function LoginPage() {
  return (
    <AuthLayout
      title="Login"
      subtitle="Welcome back! Please enter your details."
    >
      <form className="space-y-4">
        <Input
          className="py-2"
          label="Email"
          type="email"
          placeholder="Enter your email id"
        />
        <div className="flex flex-col">
          <Input
            className="py-2"
            label="Password"
            type="password"
            placeholder="Enter your password"
          />
          <div className="flex justify-between text-sm">
            <a
              href="/auth/forgot-password"
              className="text-orange-500 hover:underline float-end"
            >
              Forgot password?
            </a>
          </div>
        </div>
        <Button type="button" onClick={() => alert("hey")}>
          {" "}
          Login{" "}
        </Button>
      </form>
      <p className="mt-6 flex gap-1 text-sm text-gray-500">
        Don't have an account?
        <Anchor href="?type=signup" className="text-primary font-semibold">
          Sign Up
        </Anchor>
      </p>
      <LoginWithGMail/>
    </AuthLayout>
  );
}



export function SignupPage() {
  return (
    <AuthLayout title="Sign Up" subtitle="Create your account to get started.">
      <form className="space-y-4">
        <Input
          className="py-2"
          label="Full Name"
          placeholder="Enter your full name"
        />
        <Input
          className="py-2"
          label="Email"
          type="email"
          placeholder="Enter your email"
        />
        <Input
          className="py-2"
          label="Password"
          type="password"
          placeholder="Enter your password"
        />
        <Button type="submit">Create Account</Button>
      </form>
      <p className="mt-6 flex gap-1 text-sm text-gray-500">
        Already have an account?{" "}
        <Anchor href="?type=login" className="text-primary font-semibold">
          Login
        </Anchor>
      </p>
      <LoginWithGMail />
    </AuthLayout>
  );
}
