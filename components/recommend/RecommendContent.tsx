import Link from "next/link";
import NavBar from "@/components/home/NavBar";

const FILTER_SECTIONS = [
  {
    title: "AI Function",
    top: 173,
    height: 284,
    itemGap: 20,
    items: [
      { label: "All", checked: true, type: "checkbox" },
      { label: "Visual", checked: true, type: "checkbox" },
      { label: "UI/UX", checked: true, type: "checkbox" },
      { label: "Copy", checked: true, type: "checkbox" },
      { label: "Code", checked: true, type: "checkbox" },
    ],
  },
  {
    title: "Familiarity",
    top: 465,
    height: 199,
    itemGap: 20,
    items: [
      { label: "All", checked: false, type: "checkbox" },
      { label: "Tools I’ve Used", checked: false, type: "checkbox" },
      { label: "New to Me", checked: true, type: "checkbox" },
    ],
  },
  {
    title: "Price",
    top: 680,
    height: 240,
    itemGap: 17,
    items: [
      { label: "All", checked: false, type: "radio" },
      { label: "Free", checked: true, type: "radio" },
      { label: "Freemium", checked: true, type: "radio" },
      { label: "Paid", checked: false, type: "radio" },
    ],
  },
] as const;

const STEPS = [
  {
    title: "Visual Genration",
    desc: "Generate hero images, motion clips, and 3D assets for landing page.",
    done: true,
  },
  {
    title: "UI Design",
    desc: "Design landing page layout, components, and interactive prototypes.",
    done: false,
  },
  {
    title: "Copywriting",
    desc: "Wirte headlines, CTAs, and product descriptions that convert.",
    done: false,
  },
  {
    title: "Code Generation",
    desc: "Convert your design into production-ready code and deploy it.",
    done: false,
  },
  {
    title: "Code Refinement",
    desc: "Refine your code and add custom interaction with natural language.",
    done: false,
  },
] as const;

const STEP_LEFTS = [515, 783, 1051, 1319, 1587];
const LINE_LEFTS = [563, 831, 1099, 1367];

interface ToolCard {
  logo: string;
  name: string;
  category: string;
  description: string;
  features: readonly string[];
  matchRate: string;
  mau: string;
  price: string;
  highlighted?: boolean;
  connectFilled?: boolean;
}

const CARDS: ToolCard[] = [
  {
    logo: "/recommend/logo-midjourney.png",
    name: "Midjourney",
    category: "Visual",
    description: "An AI image generation tool that creates high-quality visuals from text prompts.",
    features: ["Linear-inspired Visuals", "Hero Image Generation", "Cinematic Aesthetic"],
    matchRate: "94%",
    mau: "18.5M",
    price: "$10/mo",
    highlighted: true,
  },
  {
    logo: "/recommend/logo-runway.png",
    name: "Runway",
    category: "Visual",
    description: "An AI video generation tool that transforms images or text into shorts, cinematic video clips.",
    features: ["Hero Motion", "Premium Product Feel", "Video from Image"],
    matchRate: "72%",
    mau: "2.6M",
    price: "Free · $15/mo",
  },
  {
    logo: "/recommend/logo-spline.png",
    name: "Spline",
    category: "Visual",
    description: "A 3D design tool for creating interacitve elements that can be embedded directly into web pages.",
    features: ["3D Web Embed", "Immersive Experience", "Developer-focused Aesthetic"],
    matchRate: "68%",
    mau: "1.2M",
    price: "Free · $9/mo",
    highlighted: true,
    connectFilled: true,
  },
  {
    logo: "/recommend/logo-figma-ai.png",
    name: "Figma AI",
    category: "UI/UX Design",
    description:
      "A design tool that uses AI to generate layout, suggest components, and automate repetitive design tasks.",
    features: ["Minimal Tone Match", "Fast Prototyping", "Layout Automation"],
    matchRate: "98%",
    mau: "4.2M",
    price: "Free · $15/mo",
  },
  {
    logo: "/recommend/logo-framer.png",
    name: "Framer",
    category: "UI/UX Design · Code",
    description:
      "A no-code web design and publishing platform for building interactive websites with smooth animations.",
    features: ["No-code Deploy", "Smooth Animations", "Interactive Landing Page"],
    matchRate: "88%",
    mau: "3.1M",
    price: "Free · $15/mo",
  },
  {
    logo: "/recommend/logo-claude.png",
    name: "Claude",
    category: "Copy",
    description: "An AI assistant by Anthropic, known for writing clear and nuanced text.",
    features: ["Minimal Copy Tone", "CTA Optimization", "Developer-friendly Writing"],
    matchRate: "91%",
    mau: "12.3M",
    price: "Free · $20/mo",
  },
  {
    logo: "/recommend/logo-v0.png",
    name: "v0 by Vercel",
    category: "Code",
    description: "AI-powered UI generation for production-ready React and Tailwind components.",
    features: ["Next.js Ready", "Design to Code", "Tailwind Compatible"],
    matchRate: "96%",
    mau: "1.8M",
    price: "Free · $20/mo",
  },
  {
    logo: "/recommend/logo-cursor.png",
    name: "Cursor",
    category: "Code",
    description:
      "An AI-native code editor built on VS Code that lets you write and refine code using natural language.",
    features: ["v0 Code Refinement", "Natural Language Editing", "Custom Interactions"],
    matchRate: "89%",
    mau: "4.0M",
    price: "Free · $20/mo",
  },
];

function FilterCard({ section }: { section: (typeof FILTER_SECTIONS)[number] }) {
  return (
    <div
      className="absolute left-[60px] w-[283px] rounded-[20px] bg-white shadow-[0px_4px_15px_0px_rgba(0,0,0,0.1)]"
      style={{ top: section.top, height: section.height }}
    >
      <div className="absolute left-[35px] top-[25px] flex w-[213px] items-center justify-between">
        <span className="font-pretendard text-[18px] font-semibold leading-[normal] text-black">{section.title}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/login/chevron.svg" alt="" className="h-[12px] w-[7px] rotate-90" />
      </div>
      <div className="absolute left-[35px] top-[72px] flex flex-col" style={{ gap: section.itemGap }}>
        {section.items.map((item) => (
          <div
            key={item.label}
            className={`flex items-center ${item.type === "checkbox" ? "gap-[22px]" : "gap-[19px]"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                item.type === "checkbox"
                  ? item.checked
                    ? "/recommend/checkbox-checked.svg"
                    : "/recommend/checkbox-unchecked.svg"
                  : item.checked
                    ? "/recommend/radio-checked.svg"
                    : "/recommend/radio-unchecked.svg"
              }
              alt=""
              className={item.type === "checkbox" ? "h-[19px] w-[19px]" : "h-[22px] w-[22px]"}
            />
            <span className="whitespace-nowrap font-pretendard text-[18px] leading-[normal] text-black">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const GRADIENT_STROKE =
  "conic-gradient(from 0deg, #7C3AED 0%, #7C3AED 25%, #EA833E 32%, #D13AEB 50%, #EA833E 68%, #7C3AED 75%, #7C3AED 100%)";

function ToolCardView({ card }: { card: ToolCard }) {
  return (
    <div
      className={`relative h-[338px] w-[435px] rounded-[20px] shadow-[0px_4px_15px_0px_rgba(0,0,0,0.1)] ${
        card.highlighted ? "border-2 border-transparent" : "bg-white"
      }`}
      style={
        card.highlighted
          ? {
              backgroundImage: `linear-gradient(#fff, #fff), ${GRADIENT_STROKE}`,
              backgroundOrigin: "border-box",
              backgroundClip: "padding-box, border-box",
            }
          : undefined
      }
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={card.logo}
        alt=""
        className="absolute left-[26px] top-[24px] h-[48px] w-[48px] rounded-[10px] object-cover"
      />

      <p className="absolute left-[96px] top-[27px] whitespace-nowrap font-pretendard text-[18px] font-semibold leading-[normal] text-black">
        {card.name}
      </p>
      <p className="absolute left-[96px] top-[54px] whitespace-nowrap font-pretendard text-[16px] leading-[normal] text-black">
        {card.category}
      </p>

      <button
        type="button"
        className={`absolute left-[288px] top-[24px] flex h-[29px] w-[121px] items-center justify-center gap-[8px] rounded-[10px] font-pretendard text-[14px] leading-[normal] ${
          card.connectFilled ? "bg-[#7c3aed] text-white" : "border border-black bg-white text-black"
        }`}
      >
        <span>Connect</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={card.connectFilled ? "/recommend/connect-arrow-white.svg" : "/recommend/connect-arrow-black.svg"}
          alt=""
          className="h-[13.71px] w-[16px]"
        />
      </button>

      <div className="absolute left-[26px] top-[100px] h-px w-[383px] bg-[#d9d9d9]" />

      <p className="absolute left-[26px] top-[119px] w-[383px] text-justify font-pretendard text-[16px] leading-[1.4] text-[#717171]">
        {card.description}
      </p>

      <div className="absolute left-[26px] top-[183px] flex flex-col gap-[9px]">
        {card.features.map((feature) => (
          <div key={feature} className="flex items-center gap-[15px]">
            <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#717171]" />
            <span className="whitespace-nowrap font-pretendard text-[14px] leading-[normal] text-[#717171]">
              {feature}
            </span>
          </div>
        ))}
      </div>

      <div className="absolute left-[26px] top-[275px] flex w-[383px] justify-between">
        <div className="text-center">
          <p className="font-pretendard text-[16px] font-medium leading-[1.4] text-black">{card.matchRate}</p>
          <p className="font-pretendard text-[14px] leading-[normal] text-[#717171]">Match Rate</p>
        </div>
        <div className="text-center">
          <p className="font-pretendard text-[16px] font-medium leading-[1.4] text-black">{card.mau}</p>
          <p className="font-pretendard text-[14px] leading-[normal] text-[#717171]">MAU</p>
        </div>
        <div className="text-center">
          <p className="whitespace-nowrap font-pretendard text-[16px] font-medium leading-[1.4] text-black">
            {card.price}
          </p>
          <p className="font-pretendard text-[14px] leading-[normal] text-[#717171]">Price</p>
        </div>
      </div>
    </div>
  );
}

export default function RecommendContent() {
  return (
    <div className="relative h-full w-full bg-[#f6f7f9] font-pretendard">
      <div className="absolute left-[61px] top-[60px] h-[38px] w-[1745px]">
        <NavBar active="recommend" />
      </div>

      {FILTER_SECTIONS.map((section) => (
        <FilterCard key={section.title} section={section} />
      ))}

      <div className="absolute left-[515px] top-[179px] flex items-center gap-[10px]">
        <p className="whitespace-nowrap text-[20px] font-medium leading-[normal] text-black">
          Landing page design + code, with visuals and copy
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/login/chevron.svg" alt="" className="h-[12px] w-[7px] rotate-90 object-contain" />
      </div>

      <div className="absolute left-[515px] top-[273px] h-[26px] w-[1298px]">
        {STEPS.map((step, i) => (
          <div key={step.title} className="absolute top-0" style={{ left: STEP_LEFTS[i] - 515 }}>
            {step.done ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src="/recommend/step-check.svg" alt="" className="h-[26px] w-[26px]" />
            ) : (
              <div
                className={`h-[26px] w-[26px] rounded-full border bg-white ${
                  i === 1 ? "border-[#7c3aed]" : "border-[#919191]"
                }`}
              />
            )}
          </div>
        ))}
        {LINE_LEFTS.map((left, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={left}
            src={i === 0 ? "/recommend/step-line-active.svg" : "/recommend/step-line-gray.svg"}
            alt=""
            className="absolute top-[12px] h-[2px] w-[220px]"
            style={{ left: left - 515 }}
          />
        ))}
      </div>

      <div className="absolute left-[515px] top-[323px] flex w-[1298px] justify-between">
        {STEPS.map((step) => (
          <div key={step.title} className="relative w-[219px]">
            <p className="absolute left-0 top-0 whitespace-nowrap font-pretendard text-[18px] font-semibold leading-[normal] text-black">
              {step.title}
            </p>
            <p className="absolute left-0 top-[36px] w-[219px] font-pretendard text-[16px] leading-[1.4] text-[#717171]">
              {step.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="absolute left-[1523px] top-[525px] h-[16px] w-[290px] font-pretendard text-[16px] leading-[normal]">
        <span className="absolute left-0 top-[8px] h-[5px] w-[5px] rounded-full bg-[#7c3aed]" />
        <span className="absolute left-[15px] top-0 whitespace-nowrap font-medium text-[#7c3aed]">Best Match</span>
        <span className="absolute left-[138px] top-0 whitespace-nowrap text-[#717171]">Most Popular</span>
        <span className="absolute left-[275px] top-0 whitespace-nowrap text-[#717171]">Newest</span>
      </div>

      <div className="absolute left-[515px] top-[582px] grid grid-cols-3 gap-[20px]">
        {CARDS.map((card) => (
          <ToolCardView key={card.name} card={card} />
        ))}
      </div>

      <Link
        href="/chat"
        className="absolute left-[calc(50%+97px)] top-[1712px] flex h-[48px] w-[250px] -translate-x-1/2 items-center justify-center gap-[10px] rounded-[15px] bg-[#d9d9d9] font-pretendard text-[20px] leading-[1.4] text-black"
      >
        <span>Back to Chat</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/chat/chevron-black.svg" alt="" className="h-[12px] w-[7px]" />
      </Link>

      <Link
        href="/workspace"
        className="absolute left-[calc(50%+357px)] top-[1712px] flex h-[48px] w-[250px] -translate-x-1/2 items-center justify-center gap-[10px] rounded-[15px] bg-[#7c3aed] font-pretendard text-[20px] leading-[1.4] text-white"
      >
        <span>Start Workspace</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/chat/chevron-white.svg" alt="" className="h-[12px] w-[7px]" />
      </Link>
    </div>
  );
}
