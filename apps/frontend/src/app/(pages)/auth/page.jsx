"use client"
import {LoginPage, SignupPage} from "@/app/components/auth/AuthForm"
import ParentWrapper from "@/app/components/ui/ParentWrapper"
import Wrapper from "@/app/components/ui/Wrapper"
import { useSearchParams } from "next/navigation";

function page() {
  const searchParams = useSearchParams();
  const paramData = searchParams.get("type");
  return (
    <ParentWrapper className=" bg-gray-50">
      <Wrapper>
        {paramData == "login" && <LoginPage />}
        {paramData == "signup" && <SignupPage />}
      </Wrapper>
    </ParentWrapper>
  );
}

export default page