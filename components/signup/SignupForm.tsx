"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import TextField from "@/components/ui/TextField";
import Checkbox from "@/components/ui/Checkbox";
import { EyeIcon, EyeOffIcon } from "@/components/ui/PasswordToggleIcon";
import LanguageDropdown from "@/components/ui/LanguageDropdown";

export default function SignupForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");

  const allFieldsFilled =
    name.trim() !== "" &&
    email.trim() !== "" &&
    password.trim() !== "" &&
    repeatPassword.trim() !== "";
  const passwordsMatch = password === repeatPassword;
  const isFormFilled = allFieldsFilled && passwordsMatch;

  return (
    <div className="absolute left-[925px] top-0 h-[1080px] w-[995px]">
      <p className="absolute left-[564px] top-[85px] whitespace-nowrap font-pretendard text-[15px] text-black">
        Already have an account?
      </p>
      <Link
        href="/login"
        className="absolute left-[750px] top-[80px] flex h-[29px] w-[102px] items-center justify-center rounded-[10px] border border-black font-pretendard text-[15px] font-semibold text-black transition-opacity hover:opacity-70"
      >
        Sign In
      </Link>

      <p className="absolute left-[497px] top-[248px] -translate-x-1/2 whitespace-nowrap font-pretendard text-[30px] font-semibold text-black">
        Sign Up
      </p>
      <p className="absolute left-[497.5px] top-[293px] -translate-x-1/2 whitespace-nowrap font-pretendard text-[20px] text-black">
        Create an account to get started.
      </p>

      <TextField
        className="absolute left-[258px] top-[344px]"
        label="Name *"
        type="text"
        placeholder="Guest"
        value={name}
        onChange={(e) => setName(e.target.value)}
        icon={
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src="/login/user-icon.svg" alt="" className="h-[16px] w-[16px]" />
        }
      />

      <TextField
        className="absolute left-[258px] top-[458px]"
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

      <TextField
        className="absolute left-[258px] top-[572px]"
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

      <TextField
        className="absolute left-[258px] top-[686px]"
        label="Repeat Password *"
        type={showRepeatPassword ? "text" : "password"}
        value={repeatPassword}
        onChange={(e) => setRepeatPassword(e.target.value)}
        icon={
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src="/login/lock-icon.svg" alt="" className="h-[17px] w-[16px]" />
        }
        trailingIcon={
          <button
            type="button"
            onClick={() => setShowRepeatPassword((v) => !v)}
            aria-label={showRepeatPassword ? "Hide password" : "Show password"}
            className="flex h-[18px] w-[18.33px] items-center justify-center border-0 bg-transparent p-0 leading-none"
          >
            {showRepeatPassword ? (
              <EyeIcon className="h-[13.75px] w-[18.33px] text-black" />
            ) : (
              <EyeOffIcon className="h-[18px] w-[18px] text-black" />
            )}
          </button>
        }
      />

      <div className="absolute left-[258px] top-[793px]">
        <Checkbox label="I accept the account creation terms" />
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
          Sign Up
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
