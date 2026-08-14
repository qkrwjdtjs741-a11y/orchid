import Link from "next/link";
import NavBar from "@/components/home/NavBar";
import Sidebar from "@/components/home/Sidebar";
import PromptBox from "@/components/home/PromptBox";

const FIRST_USER_MESSAGE = "I want to design a landing page and build it with code.";

const ACTION_ICONS = [
  { src: "/chat/action-copy.svg", alt: "Copy" },
  { src: "/chat/action-thumbsup.svg", alt: "Good response" },
  { src: "/chat/action-thumbsdown.svg", alt: "Bad response" },
  { src: "/chat/action-share.svg", alt: "Share" },
  { src: "/chat/action-refresh.svg", alt: "Regenerate" },
];

export default function ChatContent() {
  return (
    <div className="relative h-full w-full bg-[#f6f7f9] font-pretendard">
      <div className="absolute left-[61px] top-[60px] h-[38px] w-[1745px]">
        <NavBar />
      </div>

      <div className="absolute left-[60px] top-[173px]">
        <Sidebar />
      </div>

      <div className="absolute left-[515px] top-[179px] flex items-center gap-[10px]">
        <p className="whitespace-nowrap text-[20px] font-medium text-black">
          Landing page design + code, with visuals and copy
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/login/chevron.svg" alt="" className="h-[12px] w-[7px] rotate-90 object-contain" />
      </div>

      <div className="absolute left-[1148px] top-[179px] flex max-w-[560px] items-center justify-center rounded-[15px] bg-[#d9d9d9] px-[40px] py-[10px]">
        <p className="whitespace-nowrap text-[20px] leading-[1.4] text-black">{FIRST_USER_MESSAGE}</p>
      </div>

      <p className="absolute left-[667px] top-[277px] w-[869px] text-[20px] leading-[1.4] text-black">
        Got it ㅡ design through to code.
        <br />
        What&rsquo;s this landing page for? For example, a product launch, a portfolio, or a service introduction?
      </p>

      <div className="absolute left-[1206px] top-[383px] flex max-w-[502px] items-center justify-center rounded-[15px] bg-[#d9d9d9] px-[40px] py-[10px]">
        <p className="text-[20px] leading-[1.4] text-black">
          It&rsquo;s for launching a new AI productivity tool.
          <br />
          The target users are designers and developers.
        </p>
      </div>

      <p className="absolute left-[667px] top-[509px] w-[878px] text-[20px] leading-[1.4] text-black">
        A product launch for designers and developers ㅡ that audience usually responds well to clean, technical
        visuals. Do you have a tone in mind? Something minimal and modern, bold and energetic, or do you have
        reference site you like?
      </p>

      <div className="absolute left-[1068px] top-[643px] flex max-w-[640px] items-center justify-center rounded-[15px] bg-[#d9d9d9] px-[40px] py-[10px]">
        <p className="whitespace-nowrap text-[20px] leading-[1.4] text-black">
          Minimal and modern. Something like Linear or Vercel&rsquo;s website.
        </p>
      </div>

      <p className="absolute left-[667px] top-[741px] w-[724px] text-[20px] leading-[1.4] text-black">
        Linear and Vercel ㅡ great references, clean and developer-friendly.
        <br />
        For the code side, do you already have a tech stack in mind, like React or Next.js?
        <br />
        Or would you like me to recommend one based on your design?
      </p>

      <div className="absolute left-[958px] top-[875px] flex max-w-[750px] items-center justify-center rounded-[15px] bg-[#d9d9d9] px-[40px] py-[10px]">
        <p className="whitespace-nowrap text-[20px] leading-[1.4] text-black">
          I&rsquo;d like you to recommend one. I&rsquo;m not too familiar with fronted frameworks.
        </p>
      </div>

      <p className="absolute left-[667px] top-[973px] w-[615px] whitespace-pre-wrap text-[20px] leading-[1.4] text-black">
        {`One more detail — what size should this be? For example,  desktop-first (1920px) with responsive breakpoints, or mobile-first?`}
      </p>

      <div className="absolute left-[1168px] top-[1079px] flex max-w-[540px] items-center justify-center rounded-[15px] bg-[#d9d9d9] px-[40px] py-[10px]">
        <p className="whitespace-nowrap text-[20px] leading-[1.4] text-black">
          Desktop-first, but it should still work well on mobile.
        </p>
      </div>

      <p className="absolute left-[667px] top-[1177px] w-[875px] text-[20px] leading-[1.4] text-black">
        {`Got it — 1920px desktop as the primary layout, with responsive breakpoints for tablet and mobile.`}
        <br />
        One last thing ㅡ what&rsquo;s the name of this product?
      </p>

      <div className="absolute left-[1465px] top-[1255px] flex max-w-[243px] items-center justify-center rounded-[15px] bg-[#d9d9d9] px-[40px] py-[10px]">
        <p className="whitespace-nowrap text-[20px] leading-[1.4] text-black">Let&rsquo;s call it Orchid.</p>
      </div>

      <p className="absolute left-[667px] top-[1353px] w-[1000px] whitespace-pre-wrap text-[20px] leading-[1.4] text-black">
        {`Perfect, that helps. Here's what I've got: a minimal, modern  landing page for an AI productivity tool, targeting designers  and developers, inspired by Linear and Vercel — desktop-first  (1920px) with responsive breakpoints, design through code, with  a framework recommendation included. Ready to see your AI stack?`}
      </p>

      <div className="absolute left-[667px] top-[1467px] flex items-center gap-[15px]">
        {ACTION_ICONS.map((icon) => (
          <button key={icon.alt} type="button" className="flex h-[16px] w-[16px] border-0 bg-transparent p-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={icon.src} alt={icon.alt} className="h-full w-full" />
          </button>
        ))}
      </div>

      <div className="absolute left-[664px] top-[1513px] h-[47px] w-[49.76px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/chat/orb-decoration.png" alt="" className="h-full w-full" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/chat/orb-ellipse.svg"
          alt=""
          className="absolute left-[50px] top-[24px] h-[29px] w-[24px] rotate-[152deg]"
        />
      </div>

      <div className="absolute left-[calc(50%+97px)] top-[1597px] flex h-[48px] w-[250px] -translate-x-1/2 items-center justify-center gap-[10px] rounded-[15px] bg-[#d9d9d9]">
        <span className="text-[20px] leading-[1.4] text-black">Add More Details</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/chat/chevron-black.svg" alt="" className="h-[12px] w-[7px]" />
      </div>

      <Link
        href="/recommend"
        className="absolute left-[calc(50%+357px)] top-[1597px] flex h-[48px] w-[250px] -translate-x-1/2 items-center justify-center gap-[10px] rounded-[15px] bg-[#7c3aed]"
      >
        <span className="text-[20px] leading-[1.4] text-white">See My Stack</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/chat/chevron-white.svg" alt="" className="h-[12px] w-[7px]" />
      </Link>

      <div className="absolute left-[calc(50%+227.5px)] top-[1690px] -translate-x-1/2">
        <PromptBox />
      </div>
    </div>
  );
}
