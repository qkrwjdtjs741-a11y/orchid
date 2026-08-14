"use client";

import { useState } from "react";

export default function Checkbox({ label }: { label: string }) {
  const [checked, setChecked] = useState(false);

  return (
    <label className="flex cursor-pointer items-center gap-[15px]">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => setChecked((c) => !c)}
        className="sr-only"
      />
      <span
        aria-hidden
        className={`flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-[3px] border border-black ${
          checked ? "bg-black" : "bg-white"
        }`}
      >
        {checked && (
          <svg viewBox="0 0 10 8" className="h-[8px] w-[10px]">
            <path
              d="M1 4L4 7L9 1"
              stroke="white"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className="whitespace-nowrap font-pretendard text-[15px] text-black">{label}</span>
    </label>
  );
}
