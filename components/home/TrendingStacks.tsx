"use client";

import { useRef } from "react";

interface Stack {
  title: string;
  subtitle: string;
  count: string;
  badgeColor: string;
  icons: string[];
}

const STACKS: Stack[] = [
  {
    title: "Video Production",
    subtitle: "From video editing to publishing",
    count: "1.8K",
    badgeColor: "#c7c7c7",
    icons: [
      "/home/icons/video-1.png",
      "/home/icons/video-2.png",
      "/home/icons/video-3.png",
      "/home/icons/video-4.png",
      "/home/icons/video-5.png",
    ],
  },
  {
    title: "Brand Design",
    subtitle: "From branding to packaging",
    count: "1.2K",
    badgeColor: "#d9d9d9",
    icons: [
      "/home/icons/brand-1.png",
      "/home/icons/brand-2.png",
      "/home/icons/brand-3.png",
      "/home/icons/brand-4.png",
      "/home/icons/brand-5.png",
    ],
  },
  {
    title: "UI/UX Research",
    subtitle: "From research to usability testing",
    count: "980",
    badgeColor: "#d9d9d9",
    icons: [
      "/home/icons/uiux-1.png",
      "/home/icons/uiux-2.png",
      "/home/icons/uiux-3.png",
      "/home/icons/uiux-4.png",
      "/home/icons/uiux-5.png",
    ],
  },
];

function StackCard({ title, subtitle, count, badgeColor, icons }: Stack) {
  return (
    <div className="flex h-[126px] w-[283px] shrink-0 flex-col justify-between rounded-[15px] bg-white p-[20px] shadow-[0px_4px_15px_0px_rgba(0,0,0,0.1)]">
      <div>
        <div className="flex items-center justify-between">
          <span className="font-pretendard text-[16px] font-semibold text-black">{title}</span>
          <span
            className="flex h-[16px] w-[47px] items-center justify-center rounded-[15px] font-pretendard text-[12px] text-white"
            style={{ backgroundColor: badgeColor }}
          >
            {count}
          </span>
        </div>
        <p className="mt-[2px] font-pretendard text-[14px] text-black">{subtitle}</p>
      </div>
      <div className="flex items-center gap-[2px]">
        {icons.map((icon, i) => (
          <div
            key={i}
            className="h-[24px] w-[24px] shrink-0 overflow-hidden rounded-[5px]"
            style={{ aspectRatio: "1 / 1" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={icon} alt="" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TrendingStacks() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="mt-[54px] w-[890px] shrink-0">
      <h3 className="font-pretendard text-[18px] font-semibold text-black">Trending Stacks</h3>
      <p className="mt-[4px] font-pretendard text-[16px] text-black">
        AI combinations designers use most in real time
      </p>

      <div className="relative mt-[26px]">
        <div ref={scrollRef} className="flex gap-[20px] overflow-x-auto scroll-smooth">
          {STACKS.map((stack) => (
            <StackCard key={stack.title} {...stack} />
          ))}
        </div>
        <button
          type="button"
          onClick={() => scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" })}
          aria-label="Show more stacks"
          className="absolute right-[-27px] top-1/2 flex h-[24px] w-[24px] -translate-y-1/2 items-center justify-center border-0 bg-transparent p-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/login/chevron.svg" alt="" className="h-[12px] w-[7px]" />
        </button>
      </div>
    </div>
  );
}
