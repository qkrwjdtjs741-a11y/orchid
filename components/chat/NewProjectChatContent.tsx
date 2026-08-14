import Link from "next/link";
import NavBar from "@/components/home/NavBar";
import Sidebar from "@/components/home/Sidebar";
import PromptBox from "@/components/home/PromptBox";

const ACTION_ICONS = [
  { src: "/chat/action-copy.svg", alt: "Copy" },
  { src: "/chat/action-thumbsup.svg", alt: "Good response" },
  { src: "/chat/action-thumbsdown.svg", alt: "Bad response" },
  { src: "/chat/action-share.svg", alt: "Share" },
  { src: "/chat/action-refresh.svg", alt: "Regenerate" },
];

const STACK_TOOLS = [
  "/chat/new-project/icon-41.png",
  "/chat/new-project/icon-37.png",
  "/chat/new-project/icon-39.png",
  "/chat/new-project/icon-36.png",
];

export default function NewProjectChatContent() {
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

      {/* ---------- Stack preview card ---------- */}
      <div className="absolute left-[1273px] top-[179px] h-[388px] w-[435px] rounded-[20px] bg-white shadow-[0px_4px_15px_0px_rgba(0,0,0,0.1)]">
        <div className="absolute left-[23px] top-[23px] h-[219px] w-[389px] overflow-hidden rounded-[10px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/chat/new-project/thumb-brand.png"
            alt=""
            className="absolute left-0 top-[-72.03%] h-[315.67%] w-full max-w-none"
          />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/library/pin-icon.svg" alt="" className="absolute left-[375px] top-[205px] h-[25px] w-[25px]" />

        <p className="absolute left-[26px] top-[266px] w-[383px] truncate text-[18px] font-semibold leading-[normal] text-black">
          Brand Design
        </p>
        <p className="absolute left-[26px] top-[293px] w-[383px] truncate text-[16px] leading-[normal] text-black">
          Brand style guide, with logo, color, and typography
        </p>

        <div className="absolute left-[26px] top-[332px] flex items-center gap-[5px]">
          {STACK_TOOLS.map((icon) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={icon} src={icon} alt="" className="h-[30px] w-[30px] shrink-0 rounded-[7px] object-cover" />
          ))}
        </div>
      </div>

      {/* ---------- Conversation ---------- */}
      <p className="absolute left-[667px] top-[617px] w-[869px] text-[20px] leading-[1.4] text-black">
        Got it ㅡ you&rsquo;re starting a new project with your Brand Design stack :
        <br />
        Midjourney, Ideogram, Claude, and Figma AI.
      </p>

      <div className="absolute left-[1173px] top-[723px] flex max-w-[560px] items-center justify-center rounded-[15px] bg-[#d9d9d9] px-[40px] py-[10px]">
        <p className="whitespace-nowrap text-[20px] leading-[1.4] text-black">
          I want to create a brand identity for a coffee brand.
        </p>
      </div>

      <p className="absolute left-[667px] top-[821px] w-[878px] text-[20px] leading-[1.4] text-black">
        A coffee brand ㅡ that gives us a lot of room for warmth and character.
        <br />
        Do you have a tone in mind? Something rustic and artisanal, clean and modern,
        <br />
        or a reference brand you like?
      </p>

      <div className="absolute left-[911px] top-[955px] flex max-w-[750px] items-center justify-center rounded-[15px] bg-[#d9d9d9] px-[40px] py-[10px]">
        <p className="whitespace-nowrap text-[20px] leading-[1.4] text-black">
          Clean and modern, but still warm. Something like Blue Bottle or Onyx coffee Lab.
        </p>
      </div>

      <p className="absolute left-[667px] top-[1053px] w-[878px] text-[20px] leading-[1.4] text-black">
        Blue Bottle and Onyx coffee Lab ㅡ clean, modern, still approachable.
        <br />
        Since your stack is already set, I&rsquo;ll skip straight to the detials.
        <br />
        What deliverables do you need? For example, just a logo, or a full style guide
        <br />
        with color palette and typography.
      </p>

      <div className="absolute left-[1205px] top-[1215px] flex max-w-[560px] items-center justify-center rounded-[15px] bg-[#d9d9d9] px-[40px] py-[10px]">
        <p className="whitespace-nowrap text-[20px] leading-[1.4] text-black">
          A full style guide ㅡ logo, color, and typography.
        </p>
      </div>

      <p className="absolute left-[667px] top-[1313px] w-[615px] text-[20px] leading-[1.4] text-black">
        Got it ㅡ a full style guide with logo, color palette, and typography.
        <br />
        What&rsquo;s the name of this brand?
      </p>

      <div className="absolute left-[1466px] top-[1419px] flex max-w-[300px] items-center justify-center rounded-[15px] bg-[#d9d9d9] px-[40px] py-[10px]">
        <p className="whitespace-nowrap text-[20px] leading-[1.4] text-black">Let&rsquo;s call it Amaro.</p>
      </div>

      <p className="absolute left-[667px] top-[1517px] w-[900px] text-[20px] leading-[1.4] text-black">
        Perfect, that helps. Here&rsquo;s what I&rsquo;ve got : a clean, modern, warm brand identity for &ldquo;Amaro,&rdquo;
        <br />
        a coffee brand, inspired by Blue Bottle and Onyx Coffee Lab ㅡ a full style guide with logo,
        <br />
        color, and typography, using your Brand Design stack. Ready to start?
      </p>

      <div className="absolute left-[667px] top-[1632px] flex items-center gap-[15px]">
        {ACTION_ICONS.map((icon) => (
          <button key={icon.alt} type="button" className="flex h-[16px] w-[16px] border-0 bg-transparent p-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={icon.src} alt={icon.alt} className="h-full w-full" />
          </button>
        ))}
      </div>

      <div className="absolute left-[664px] top-[1678px] h-[47px] w-[49.76px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/chat/orb-decoration.png" alt="" className="h-full w-full" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/chat/orb-ellipse.svg"
          alt=""
          className="absolute left-[50px] top-[24px] h-[29px] w-[24px] rotate-[152deg]"
        />
      </div>

      <div className="absolute left-[calc(50%+97px)] top-[1761px] flex h-[48px] w-[250px] -translate-x-1/2 items-center justify-center gap-[10px] rounded-[15px] bg-[#d9d9d9]">
        <span className="text-[20px] leading-[1.4] text-black">Add More Details</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/chat/chevron-black.svg" alt="" className="h-[12px] w-[7px]" />
      </div>

      <Link
        href="/workspace"
        className="absolute left-[calc(50%+357px)] top-[1761px] flex h-[48px] w-[250px] -translate-x-1/2 items-center justify-center gap-[10px] rounded-[15px] bg-[#7c3aed]"
      >
        <span className="text-[20px] leading-[1.4] text-white">Start with This Stack</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/chat/chevron-white.svg" alt="" className="h-[12px] w-[7px]" />
      </Link>

      <div className="absolute left-[calc(50%+227.5px)] top-[1854px] -translate-x-1/2">
        <PromptBox />
      </div>
    </div>
  );
}
