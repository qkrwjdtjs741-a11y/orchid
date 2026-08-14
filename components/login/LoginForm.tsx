"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import TextField from "@/components/ui/TextField";
import Checkbox from "@/components/ui/Checkbox";
import Divider from "@/components/ui/Divider";
import { EyeIcon, EyeOffIcon } from "@/components/ui/PasswordToggleIcon";
import LanguageDropdown from "@/components/ui/LanguageDropdown";

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isFormFilled = email.trim() !== "" && password.trim() !== "";

  return (
    <div className="absolute left-[925px] top-0 h-[1080px] w-[995px]">
      <p className="absolute left-[580px] top-[85px] whitespace-nowrap font-pretendard text-[15px] text-black">
        Don&rsquo;t have an account?
      </p>
      <Link
        href="/signup"
        className="absolute left-[750px] top-[80px] flex h-[29px] w-[102px] items-center justify-center rounded-[10px] border border-black font-pretendard text-[15px] font-semibold text-black transition-opacity hover:opacity-70"
      >
        Sign Up
      </Link>

      <p className="absolute left-[497px] top-[362px] -translate-x-1/2 whitespace-nowrap font-pretendard text-[30px] font-semibold text-black">
        Login to your account
      </p>
      <p className="absolute left-[497px] top-[407px] -translate-x-1/2 whitespace-nowrap font-pretendard text-[20px] text-black">
        Enter your details to login.
      </p>

      <div className="absolute left-[258px] top-[461px]">
        <Button
          type="button"
          variant="outline"
          className="h-[53px] w-[479px] rounded-[15px] text-[20px] font-semibold"
          onClick={() => router.push("/home")}
          icon={
            <span className="relative h-[22px] w-[22px] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/login/google-icon.png"
                alt=""
                className="absolute left-[-89.03%] top-[-52.23%] h-[204.46%] w-[276.13%] max-w-none"
              />
            </span>
          }
        >
          Continue with Google
        </Button>
      </div>

      <div className="absolute left-[258px] top-[534px]">
        <Divider label="OR" />
      </div>

      <div className="absolute left-[258px] top-[572px]">
        <TextField
          label="Email Address *"
          type="email"
          placeholder="hello@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          icon={
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src="/login/mail-icon.svg" alt="" className="h-[14px] w-[18px]" />
          }
        />
      </div>

      <div className="absolute left-[258px] top-[686px]">
        <TextField
          label="Password *"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          icon={
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src="/login/lock-icon.svg" alt="" className="h-[17px] w-[16px]" />
          }
          trailingIcon={
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="flex h-[18px] w-[18.33px] items-center justify-center border-0 bg-transparent p-0 leading-none"
            >
              {showPassword ? (
                <EyeIcon className="h-[13.75px] w-[18.33px] text-black" />
              ) : (
                <EyeOffIcon className="h-[18px] w-[18px] text-black" />
              )}
            </button>
          }
        />
      </div>

      <div className="absolute left-[258px] top-[793px]">
        <Checkbox label="Keep me logged in" />
      </div>

      <div className="absolute left-[617px] top-[792px]">
        <a
          href="#"
          className="whitespace-nowrap font-pretendard text-[15px] text-black underline decoration-black decoration-1 underline-offset-[5px]"
        >
          Forgot password?
        </a>
      </div>

      <div className="absolute left-[258px] top-[840px]">
        <Button
          type="button"
          variant="primary"
          className="h-[53px] w-[479px] rounded-[15px] text-[18px] disabled:cursor-not-allowed"
          style={isFormFilled ? { backgroundColor: "#7C3AED" } : undefined}
          disabled={!isFormFilled}
          onClick={() => {
            if (isFormFilled) router.push("/home");
          }}
        >
          Login
        </Button>
      </div>

      <div className="absolute left-[143px] top-[986px] flex items-center gap-[15px] font-pretendard text-[15px] text-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/login/copyright-icon.svg" alt="" className="h-[18px] w-[18px] shrink-0" />
        <span className="whitespace-nowrap">2026 Orchid</span>
      </div>

      <LanguageDropdown />
    </div>
  );
}
