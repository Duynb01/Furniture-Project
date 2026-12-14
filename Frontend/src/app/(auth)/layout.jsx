"use client";
import "@/styles/globals.css";
import Image from "next/image";
import SocialAccount from "@/components/SociaAccount";
export default function AuthLayout({ children }) {
  return (
    <>
      <div className="w-[92%] max-w-[30rem] mx-auto my-7 px-4 sm:px-5 py-5 border rounded-sm flex flex-col">
        <a href={`/`}>
          <Image
            src="/logo.svg"
            width={120}
            height={120}
            alt="Logo"
            className="mx-auto rounded-full  font-bold"
          />
        </a>
        {children}
        <div>
          <SocialAccount />
        </div>
      </div>
    </>
  );
}
