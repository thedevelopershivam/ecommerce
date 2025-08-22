"use client";
import Image from "next/image";

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen sm:max-w-[70%] w-full md:max-w-[80%] lg:max-w-[70%] mx-auto flex items-center justify-center bg-gray-50 px-4">
      <div className="flex w-full max-w-6xl bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Left Side - Image */}
        <div className="hidden md:flex md:w-1/2 lg:w-5/12 bg-gradient-to-br from-orange-100 to-red-100 relative items-center justify-center p-6">
          <div className="relative w-full h-full flex items-center justify-center">
            <Image
              src="/images/logo/rishikesh-cart.png"
              alt="Auth Banner"
              width={300}
              height={300}
              priority
              className="object-contain max-h-[250px]"
            />
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-1/2 lg:w-7/12 p-8 lg:p-14 flex flex-col justify-center relative">
          <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-3">
            {title}
          </h1>
          <p className="text-gray-600 text-base mb-8">{subtitle}</p>
          <div className="space-y-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
