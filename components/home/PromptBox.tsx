"use client";

import { useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";

export default function PromptBox() {
  const router = useRouter();
  const [value, setValue] = useState("");

  const submit = () => {
    const task = value.trim();
    if (!task) return;
    router.push(`/chat?task=${encodeURIComponent(task)}`);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="flex h-[138px] w-[890px] shrink-0 flex-col justify-between rounded-[20px] bg-white px-[40px] py-[30px] shadow-[0px_10px_100px_0px_rgba(0,119,255,0.15),10px_0px_50px_0px_rgba(124,58,237,0.15)]">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Tell Orchid your task, and it connects you with the right AI."
        className="w-full border-0 bg-transparent font-pretendard text-[20px] leading-[1.4] text-black placeholder:text-[#717171] focus:outline-none"
      />
      <div className="flex items-center justify-between">
        <button type="button" className="flex border-0 bg-transparent p-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/home/plus-icon.svg" alt="Add" className="h-[15px] w-[15px]" />
        </button>
        <div className="flex items-center">
          <button
            type="button"
            className="mr-[30px] flex items-center border-0 bg-transparent p-0 font-pretendard text-[18px] leading-[1.4] text-black"
          >
            <span>Orchid 1.0</span>
          </button>
          <div className="flex items-center gap-[24px]">
            <button type="button" className="flex border-0 bg-transparent p-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/mic-icon.svg" alt="Voice input" className="h-[20px] w-[13.71px]" />
            </button>
            <button type="button" className="flex border-0 bg-transparent p-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/waveform-icon.svg" alt="Audio" className="h-[15px] w-[16px]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
