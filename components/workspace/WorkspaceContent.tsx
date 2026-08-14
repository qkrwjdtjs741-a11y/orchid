import NavBar from "@/components/home/NavBar";

const previewBg = "/workspace/preview-bg.png";
const previewOrb = "/workspace/preview-orb.png";

const midjourneyLogo = "/recommend/logo-midjourney.png";
const splineLogo = "/recommend/logo-spline.png";
const figmaAiLogo = "/recommend/logo-figma-ai.png";
const claudeLogo = "/recommend/logo-claude.png";
const v0Logo = "/recommend/logo-v0.png";
const cursorLogo = "/recommend/logo-cursor.png";

interface SidebarTool {
  icon: string;
  name: string;
  nameTop: number;
  descTop: number;
  desc: string[];
  /** Tools with more than one bullet get their own collapse chevron + a connector line linking the bullets. */
  connectorHeight?: number;
}

interface SidebarSection {
  title: string;
  top: number;
  height: number;
  tools: SidebarTool[];
}

const SIDEBAR_SECTIONS: SidebarSection[] = [
  {
    title: "Visual Generation",
    top: 173,
    height: 309,
    tools: [
      {
        icon: midjourneyLogo,
        name: "Midjourney",
        nameTop: 75,
        descTop: 112,
        desc: ["Generate hero background image (4 variations)"],
      },
      {
        icon: splineLogo,
        name: "Spline",
        nameTop: 198,
        descTop: 235,
        desc: ["Generate interactive hero 3D object (mouse-reactive)"],
      },
    ],
  },
  {
    title: "UI Design",
    top: 498,
    height: 187,
    tools: [
      {
        icon: figmaAiLogo,
        name: "Figma AI",
        nameTop: 76,
        descTop: 113,
        desc: ["Generate landing page hero layout (3 options)"],
      },
    ],
  },
  {
    title: "Copywriting",
    top: 701,
    height: 187,
    tools: [
      {
        icon: claudeLogo,
        name: "Claude",
        nameTop: 76,
        descTop: 113,
        desc: ["Write headline, subheadline, and CTA copy"],
      },
    ],
  },
  {
    title: "Code Generation",
    top: 904,
    height: 373,
    tools: [
      {
        icon: v0Logo,
        name: "v0 by Vercel",
        nameTop: 75,
        descTop: 112,
        desc: ["Generate hero section component", "Generate header and CTA button components"],
        connectorHeight: 39,
      },
      {
        icon: cursorLogo,
        name: "Cursor",
        nameTop: 262,
        descTop: 299,
        desc: ["Add fade-in animation to hero section"],
      },
    ],
  },
];

type ChatItem =
  | { kind: "flowHeader"; top: number; lines: string[] }
  | { kind: "stepTitle"; top: number; text: string }
  | { kind: "aiText"; top: number; text: string; dot?: boolean }
  | { kind: "userBubble"; top: number; left: number; width: number; text: string }
  | { kind: "running"; top: number; text: string }
  | { kind: "code"; top: number; height: number; lines: string[] }
  | { kind: "sectionLabel"; top: number; text: string };

const CHAT_ITEMS: ChatItem[] = [
  {
    kind: "flowHeader",
    top: 271,
    lines: [
      "Welcome to your Workspace.",
      "I’ve connected 6 tools and prepared a 5-step workflow for your landing page.",
    ],
  },
  { kind: "stepTitle", top: 386, text: "Step 01. Visual Generation" },
  { kind: "flowHeader", top: 418, lines: ["Let’s start with Step 01, Visual Generation."] },
  {
    kind: "aiText",
    top: 456,
    dot: true,
    text: "What kind of visuals do you have in mind for your landing page?",
  },
  { kind: "userBubble", top: 536, left: 1506, width: 325, text: "I want a dark, minimal background with a subtle purple glow." },
  {
    kind: "aiText",
    top: 636,
    dot: true,
    text: "Got it. A dark, minimal hero background with a purple glow. That’s a great fit for Midjourney, which excels at generating cinematic, high-quality images from text prompts. Shall I run it in Midjourney?",
  },
  { kind: "userBubble", top: 816, left: 1747, width: 84, text: "Yes." },
  {
    kind: "aiText",
    top: 891,
    dot: true,
    text: "Here’s the prompt I’ll run in Midjourney based on what you described.",
  },
  {
    kind: "code",
    top: 959,
    height: 137,
    lines: [
      "Clean minimal hero background, dark gradient, subtle purple light leak, ultrawide web layout, cinematic lighting, no text --ar 16:9 --style raw --v 6",
    ],
  },
  { kind: "aiText", top: 1114, text: "Shall I run this?" },
  { kind: "userBubble", top: 1169, left: 1747, width: 84, text: "Yes." },
  { kind: "running", top: 1244, text: "Running in Midjourney. This usually takes about 30-60 seconds." },
  {
    kind: "aiText",
    top: 1334,
    text: "Done! 4 images have been generated. Select the one you’d like to use from the stage, and I’ll bring it into the next step.",
  },
  { kind: "userBubble", top: 1464, left: 1559, width: 272, text: "Image selection completed." },
  {
    kind: "aiText",
    top: 1539,
    dot: true,
    text: "One more thing — you also connected Spline. Would you like an interactive 3D element in the hero as well, or keep it to the static background?",
  },
  { kind: "userBubble", top: 1669, left: 1520, width: 311, text: "Yes, let’s add a subtle 3D object that reacts to mouse movement." },
  {
    kind: "aiText",
    top: 1769,
    dot: true,
    text: "Got it. I’ll have Spline create a soft gradient orb that responds to cursor movement, layered behind the headline. Shall I run it in Spline?",
  },
  { kind: "userBubble", top: 1924, left: 1747, width: 84, text: "Yes." },
  { kind: "running", top: 1999, text: "Running in Spline. This usually takes about 30-60 seconds." },
  {
    kind: "aiText",
    top: 2089,
    text: "Done! The interactive 3D element has been generated and layered with your Midjourney background. Would you like to keep this, or make changes?",
  },
  { kind: "userBubble", top: 2269, left: 1582, width: 249, text: "Looks good, let’s keep it." },
  { kind: "flowHeader", top: 2354, lines: ["Great, visuals are ready."] },
  { kind: "stepTitle", top: 2419, text: "Step 02. UI Design" },
  { kind: "flowHeader", top: 2451, lines: ["Let’s move to Step 02, UI Design."] },
  {
    kind: "aiText",
    top: 2489,
    dot: true,
    text: "I’ll use Figma AI to build your landing page layout. Do you have a specific structure in mind, or would you like Figma AI to suggest one?",
  },
  { kind: "userBubble", top: 2619, left: 1516, width: 315, text: "Please suggest one based on my references." },
  {
    kind: "aiText",
    top: 2719,
    dot: true,
    text: "Got it. Based on your Linear and Vercel references, I’ll have Figma AI generate a minimal, full-width hero layout with a navigation bar, headline, subtext, and CTA buttons, Shall I run it in Figma AI?",
  },
  { kind: "userBubble", top: 2899, left: 1747, width: 84, text: "Yes." },
  { kind: "running", top: 2974, text: "Running in Figma AI. This usually takes about 30-60 seconds." },
  {
    kind: "aiText",
    top: 3064,
    text: "Done! Figma AI has generated 3 layout options. Your selected Midjourney image has been applied as the hero background. Choose the layout You’d like to move forward with.",
  },
  { kind: "userBubble", top: 3219, left: 1554, width: 277, text: "Layout selection completed." },
  { kind: "flowHeader", top: 3304, lines: ["Layout confirmed."] },
  { kind: "stepTitle", top: 3369, text: "Step 03. Copywriting" },
  { kind: "flowHeader", top: 3401, lines: ["Moving to Step 03, Copywriting."] },
  {
    kind: "aiText",
    top: 3439,
    dot: true,
    text: "Now let’s write the copy. I’ll use Claude for this — it’s great for concise, developer-friendly writing. What’s the core message you want your landing page to deliver?",
  },
  {
    kind: "userBubble",
    top: 3569,
    left: 1504,
    width: 327,
    text: "I want to communicate that this tool makes AI workflows effortless for designers and developers.",
  },
  {
    kind: "aiText",
    top: 3694,
    dot: true,
    text: "Got it. I’ll have Claude write a headline, subheadline, and two CTA button texts based on your message — minimal, modern, and developer-friendly. Shall I run it in Claude?",
  },
  { kind: "userBubble", top: 3874, left: 1747, width: 84, text: "Yes." },
  { kind: "running", top: 3949, text: "Running in Claude. This usually takes about 30-60 seconds." },
  { kind: "aiText", top: 4039, text: "Done! Here’s what Claude wrote." },
  {
    kind: "code",
    top: 4107,
    height: 269,
    lines: [
      "Headline: “Your AI Workflow, Effortlessly Connected.”",
      "Subheadline: “Stop switching tabs. Orchid connects your AI tools in one place so you can focus on what matters.”",
      "CTA: [ Get Started ]  [ See How It Works ]",
    ],
  },
  { kind: "aiText", top: 4394, text: "Would you like to use this copy, or would you like Claude to try again?" },
  { kind: "userBubble", top: 4474, left: 1596, width: 235, text: "I’d like to use this copy." },
  { kind: "flowHeader", top: 4559, lines: ["Copy confirmed."] },
  { kind: "stepTitle", top: 4624, text: "Step 04. Code Generation" },
  { kind: "flowHeader", top: 4656, lines: ["Moving to Step 04, Code Generation."] },
  {
    kind: "aiText",
    top: 4694,
    dot: true,
    text: "Now I’ll convert your design into code using v0 by Vercel. It will generate production-ready React and Tailwind components based on your Figma layout and copy. Shall I run it?",
  },
  { kind: "userBubble", top: 4849, left: 1747, width: 84, text: "Yes." },
  { kind: "running", top: 4924, text: "Running in v0. Converting your Figma layout and copy into React components." },
  { kind: "aiText", top: 5014, text: "Done! Here’s what was generated:" },
  {
    kind: "code",
    top: 5082,
    height: 335,
    lines: [
      "Header — logo, nav links, sticky “Get Started” button",
      "Hero — Midjourney background + Spline 3D element, headline, subheadline, two CTA buttons",
      "Responsive layout — Tailwind grid/flex, breakpoints at 768px and 1920px",
      "Components split into separate files (Header.tsx, Hero.tsx, CTAButton.tsx) for easy editing",
    ],
  },
  { kind: "aiText", top: 5435, text: "Want to review the code, or move straight to refinement?" },
  { kind: "userBubble", top: 5515, left: 1577, width: 254, text: "Let’s move to refinement." },
  { kind: "stepTitle", top: 5600, text: "Step 05. Code Refinement" },
  { kind: "flowHeader", top: 5632, lines: ["Last Step 05, Code Refinement."] },
  {
    kind: "aiText",
    top: 5670,
    dot: true,
    text: "I’ll use Cursor to polish the code and add interactions. Is there anything specific you’d like to adjust or add?",
  },
  { kind: "userBubble", top: 5775, left: 1507, width: 324, text: "I want a smooth fade-in animation when the page loads." },
  {
    kind: "aiText",
    top: 5875,
    dot: true,
    text: "Got it. I’ll have Cursor add a smooth fade-in animation to your hero section on page load. Shall I run it?",
  },
  { kind: "userBubble", top: 6005, left: 1747, width: 84, text: "Yes." },
  { kind: "running", top: 6080, text: "Running in Cursor. Adding animation and interaction logic." },
  { kind: "aiText", top: 6170, text: "Done! Here’s what Cursor added:" },
  {
    kind: "code",
    top: 6238,
    height: 335,
    lines: [
      "// Hero.tsx",
      "const [isVisible, setIsVisible] = useState(false);",
      "useEffect(() => setIsVisible(true), []);",
      '<div className={`transition-opacity duration-700 ease-out ${isVisible ? "opacity-100" : "opacity-0"}`}>',
      "- Fade-in on mount, 700ms ease-out",
      "- Applied to the hero section only, so nav stays instantly visible",
      "- No extra dependencies — pure Tailwind + React state",
    ],
  },
  { kind: "aiText", top: 6591, text: "The fade-in animation has been added. Would you like to keep this, or make more changes?" },
  { kind: "userBubble", top: 6696, left: 1582, width: 249, text: "Looks good, let’s keep it." },
  { kind: "sectionLabel", top: 6781, text: "Save" },
  {
    kind: "aiText",
    top: 6813,
    dot: true,
    text: "Your landing page is complete. Before we save this, here’s a quick recap of your workflow:",
  },
  {
    kind: "code",
    top: 6906,
    height: 291,
    lines: [
      "1. Visual — Midjourney (background) + Spline (3D interaction)",
      "2. UI Design — Figma AI, based on Linear/Vercel references",
      "3. Copy — Claude",
      "4. Code — v0 (React + Tailwind)",
      "5. Refinement — Cursor (fade-in animation)",
    ],
  },
  { kind: "aiText", top: 7215, text: "Is there anything you’d like to revisit, or shall I save this as a Stack in your Library?" },
  { kind: "userBubble", top: 7295, left: 1621, width: 210, text: "Looks good, save it." },
  { kind: "aiText", top: 7370, text: "Saved to your Library as “AI Productivity Tool Landing Page.”" },
  { kind: "sectionLabel", top: 7460, text: "Export" },
  {
    kind: "aiText",
    top: 7492,
    dot: true,
    text: "Your landing page is also ready to ship. How would you like to export it?",
  },
  {
    kind: "code",
    top: 7560,
    height: 93,
    lines: ["[ Deploy to Vercel ]   [ Download Code ]   [ Open in Cursor ]"],
  },
  { kind: "userBubble", top: 7683, left: 1645, width: 186, text: "Deploy to Vercel." },
  { kind: "running", top: 7758, text: "Building and deploying. This usually takes about 1-2 minutes." },
  { kind: "aiText", top: 7848, text: "Done! Your landing page is live." },
  {
    kind: "code",
    top: 7916,
    height: 137,
    lines: ["https://ai-productivity-tool.vercel.app", "[ Copy Link ]   [ Open Site ]"],
  },
];

function SidebarCard({ section }: { section: SidebarSection }) {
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

      {section.tools.map((tool) => (
        <div key={tool.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={tool.icon}
            alt=""
            className="absolute left-[35px] h-[25px] w-[25px] rounded-[6px] object-cover"
            style={{ top: tool.nameTop - 9 }}
          />
          <span
            className="absolute left-[76px] whitespace-nowrap font-pretendard text-[18px] font-medium leading-[normal] text-black"
            style={{ top: tool.nameTop }}
          >
            {tool.name}
          </span>
          {tool.desc.length > 1 && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/login/chevron.svg"
              alt=""
              className="absolute left-[248px] h-[12px] w-[7px] rotate-90"
              style={{ top: tool.nameTop }}
            />
          )}
          {tool.connectorHeight && (
            <span
              className="absolute left-[38px] w-px bg-[#d9d9d9]"
              style={{ top: tool.descTop + 24, height: tool.connectorHeight }}
            />
          )}
          <div className="absolute left-[35px] flex flex-col gap-[10px]" style={{ top: tool.descTop }}>
            {tool.desc.map((line) => (
              <div key={line} className="flex items-start gap-[11px]">
                <span className="mt-[7px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#717171]" />
                <span className="w-[197px] font-pretendard text-[16px] leading-[1.4] text-[#717171]">{line}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ChatBullet({ top }: { top: number }) {
  return <span className="absolute left-[1467px] h-[5px] w-[5px] rounded-full bg-black" style={{ top: top + 11 }} />;
}

function ChatFlowHeader({ item }: { item: Extract<ChatItem, { kind: "flowHeader" }> }) {
  return (
    <div
      className="absolute left-[1466px] w-[365px] font-pretendard text-[18px] leading-[1.4] text-black"
      style={{ top: item.top }}
    >
      {item.lines.map((line) => (
        <p key={line} className="m-0">
          {line}
        </p>
      ))}
    </div>
  );
}

function ChatStepTitle({ item }: { item: Extract<ChatItem, { kind: "stepTitle" }> }) {
  return (
    <p
      className="absolute left-[1466px] whitespace-nowrap font-pretendard text-[16px] leading-[1.4] text-[#717171]"
      style={{ top: item.top }}
    >
      {item.text}
    </p>
  );
}

function ChatAiText({ item }: { item: Extract<ChatItem, { kind: "aiText" }> }) {
  return (
    <>
      {item.dot && <ChatBullet top={item.top} />}
      <p
        className="absolute left-[1490px] w-[341px] font-pretendard text-[18px] leading-[1.4] text-black"
        style={{ top: item.top }}
      >
        {item.text}
      </p>
    </>
  );
}

function ChatUserBubble({ item }: { item: Extract<ChatItem, { kind: "userBubble" }> }) {
  return (
    <div
      className="absolute box-border flex items-center justify-center rounded-[15px] bg-[#d9d9d9] px-[25px] py-[10px]"
      style={{ top: item.top, left: item.left, width: item.width }}
    >
      <p className="w-full break-words font-pretendard text-[18px] leading-[1.4] text-black">{item.text}</p>
    </div>
  );
}

function ChatRunning({ item }: { item: Extract<ChatItem, { kind: "running" }> }) {
  return (
    <div className="absolute left-[1460px] flex w-[371px] items-center gap-[10px]" style={{ top: item.top }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/workspace/running-icon.svg" alt="" className="h-[19px] w-[19px] shrink-0" />
      <p className="font-pretendard text-[18px] leading-[1.4] text-black">{item.text}</p>
    </div>
  );
}

function ChatCode({ item }: { item: Extract<ChatItem, { kind: "code" }> }) {
  return (
    <div
      className="absolute left-[1490px] flex w-[341px] flex-col justify-center gap-[10px] rounded-[10px] border border-[#7c7c7c] bg-[#f6f7f9] px-[20px] py-[14px]"
      style={{ top: item.top, minHeight: item.height }}
    >
      {item.lines.map((line) => (
        <p key={line} className="font-aldrich text-[16px] leading-[1.4] text-[#636363]">
          {line}
        </p>
      ))}
    </div>
  );
}

function ChatSectionLabel({ item }: { item: Extract<ChatItem, { kind: "sectionLabel" }> }) {
  return (
    <div className="absolute left-[1490px] flex items-center gap-[8px]" style={{ top: item.top }}>
      <p className="font-pretendard text-[16px] leading-[1.4] text-[#717171]">{item.text}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/login/chevron.svg" alt="" className="h-[7px] w-[12px] rotate-90" />
    </div>
  );
}

function ChatMessage({ item }: { item: ChatItem }) {
  switch (item.kind) {
    case "flowHeader":
      return <ChatFlowHeader item={item} />;
    case "stepTitle":
      return <ChatStepTitle item={item} />;
    case "aiText":
      return <ChatAiText item={item} />;
    case "userBubble":
      return <ChatUserBubble item={item} />;
    case "running":
      return <ChatRunning item={item} />;
    case "code":
      return <ChatCode item={item} />;
    case "sectionLabel":
      return <ChatSectionLabel item={item} />;
  }
}

export default function WorkspaceContent() {
  return (
    <div className="relative h-full w-full bg-[#f6f7f9] font-pretendard">
      <div className="absolute left-[61px] top-[60px] h-[38px] w-[1745px]">
        <NavBar active="workspace" />
      </div>

      {/* ---------- Left sidebar: workflow tool tracker ---------- */}
      {SIDEBAR_SECTIONS.map((section) => (
        <SidebarCard key={section.title} section={section} />
      ))}

      {/* ---------- Center content background card ---------- */}
      <div
        className="absolute left-[363px] top-[213.5px] w-[1062px] rounded-[20px] bg-white shadow-[0px_4px_15px_0px_rgba(0,0,0,0.1)]"
        style={{ height: 8108.5 }}
      />

      {/* ---------- Right chat panel background (must render before the search bars / chat items that sit on top of it) ---------- */}
      <div
        className="absolute left-[1383px] top-[173px] w-[477px] rounded-[20px] bg-[#f0f0f0] shadow-[0px_4px_15px_0px_rgba(0,0,0,0.1)]"
        style={{ height: 8149 }}
      />
      <div className="absolute left-[1470px] w-px bg-[#e5e5e5]" style={{ top: 492, height: 7583 }} />

      {/* ---------- Tabs ---------- */}
      <div className="absolute left-[507px] top-[173px] h-[60.5px] w-[212px] rounded-t-[20px] bg-white" />
      <p className="absolute left-[393px] top-[183px] whitespace-nowrap font-pretendard text-[16px] font-medium leading-[1.4] text-[#717171]">
        TOOL VIEW
      </p>
      <p className="absolute left-[552px] top-[183px] whitespace-nowrap font-pretendard text-[16px] font-semibold leading-[1.4] text-[#7c3aed]">
        LIVE PREVIEW
      </p>
      <span className="absolute left-[669.5px] top-[192px] h-[5px] w-[5px] rounded-full bg-[#7c3aed]" />

      {/* ---------- Search Workflow toolbar riser: fuses with the center content card as one continuous
           white shape in Figma (Union 85:3691) so the search bar reads as part of the same top bar ---------- */}
      <div className="absolute left-[990px] top-[173px] h-[60.5px] w-[435px] rounded-t-[20px] bg-white" />

      {/* ---------- Search bars ---------- */}
      <div className="absolute left-[1020px] top-[193px] flex h-[40px] w-[329px] items-center justify-between rounded-[15px] bg-[#f0f0f0] px-[20px]">
        <span className="min-w-0 truncate font-pretendard text-[18px] leading-[normal] text-[#717171]">
          Search Workflow
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/workspace/search-icon.svg" alt="" className="h-[17.575px] w-[17.575px] shrink-0" />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/workspace/panel-collapse.svg" alt="" className="absolute left-[1379px] top-[205px] h-[16px] w-[16px]" />

      <div className="absolute left-[1455px] top-[193px] flex h-[40px] w-[329px] items-center justify-between rounded-[15px] bg-[#f0f0f0] px-[20px]">
        <span className="min-w-0 truncate font-pretendard text-[18px] leading-[normal] text-[#717171]">
          Search Chat
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/workspace/search-icon.svg" alt="" className="h-[17.575px] w-[17.575px] shrink-0" />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/workspace/panel-collapse.svg" alt="" className="absolute left-[1814px] top-[205px] h-[16px] w-[16px]" />

      {/* ---------- Preview toolbar: eye/code toggle (left) + device / refresh / fullscreen (right) ---------- */}
      <div className="absolute left-[393px] top-[264px] flex h-[19px] w-[63px] items-center justify-between">
        <span className="flex h-[19px] w-[19px] items-center justify-center rounded-full bg-[#7c3aed]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/workspace/toggle-eye.svg" alt="Preview" className="h-[11px] w-[11px]" />
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/workspace/toggle-code.svg" alt="Code view" className="h-[14px] w-[21px]" />
      </div>
      <div className="absolute left-[1242px] top-[264px] flex items-center gap-[13px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/workspace/device-desktop.svg" alt="Desktop" className="h-[18px] w-[18px]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/workspace/device-tablet.svg" alt="Tablet" className="h-[18px] w-[13px]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/workspace/device-mobile.svg" alt="Mobile" className="h-[14px] w-[18px]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/workspace/refresh.svg" alt="Refresh" className="h-[18px] w-[18.5px]" />
        <span className="relative h-[19px] w-[19px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/workspace/fullscreen-1.svg"
            alt=""
            className="absolute left-[9px] top-0 h-[10px] w-[10px] rotate-45"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/workspace/fullscreen-2.svg"
            alt="Fullscreen"
            className="absolute left-0 top-[9px] h-[10px] w-[10px] -rotate-135"
          />
        </span>
      </div>

      {/* ---------- Live Preview panel ---------- */}
      <div className="absolute left-[393px] top-[303px] h-[564px] w-[1002px] overflow-hidden rounded-[20px] bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={previewBg}
          alt=""
          className="absolute left-1/2 top-1/2 h-[1002px] w-[564px] -translate-x-1/2 -translate-y-1/2 rotate-90 object-cover"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={previewOrb}
          alt=""
          className="absolute left-[226px] top-[47px] h-[392px] w-[522px] object-contain opacity-40"
        />

        <p className="absolute left-[44px] top-[47px] whitespace-nowrap font-pretendard text-[16px] font-semibold leading-[1.4] text-white">
          Orchid
        </p>
        <div className="absolute left-[618px] top-[47px] flex items-center gap-[26px]">
          <span className="whitespace-nowrap font-pretendard text-[13px] font-medium leading-[1.4] text-[#9f9f9f]">
            Product
          </span>
          <span className="whitespace-nowrap font-pretendard text-[13px] font-medium leading-[1.4] text-[#9f9f9f]">
            Features
          </span>
          <span className="whitespace-nowrap font-pretendard text-[13px] font-medium leading-[1.4] text-[#9f9f9f]">
            Pricing
          </span>
          <span className="whitespace-nowrap font-pretendard text-[13px] font-medium leading-[1.4] text-[#9f9f9f]">
            Docs
          </span>
        </div>

        <p className="absolute left-[44px] top-[199px] whitespace-nowrap font-pretendard text-[47px] font-bold leading-[normal] text-white">
          Your AI Workflow,
        </p>
        <p className="absolute left-[44px] top-[255px] whitespace-nowrap bg-gradient-to-r from-[#dba9ff] to-[#2d075e] bg-clip-text font-pretendard text-[47px] font-bold leading-[normal] text-transparent">
          Effortlessly Connected.
        </p>
        <p className="absolute left-[44px] top-[338px] w-[457px] font-pretendard text-[16px] leading-[1.4] text-[#9c9c9c]">
          Stop switching tabs. Orchid connects your AI tools in one place so you can focus on what matters.
        </p>

        <button
          type="button"
          className="absolute left-[44px] top-[425px] flex h-[35px] w-[129px] items-center justify-center rounded-[8px] bg-[#7c3aed] font-pretendard text-[15px] font-semibold leading-[1.4] text-white"
        >
          Get Started
        </button>
        <button
          type="button"
          className="absolute left-[185px] top-[426px] flex h-[35px] w-[168px] items-center justify-center rounded-[8px] border border-[#7a7a7a] bg-[#141515] font-pretendard text-[15px] font-semibold leading-[1.4] text-white"
        >
          See How It Works
        </button>
      </div>

      {/* ---------- Right chat panel messages ---------- */}
      {CHAT_ITEMS.map((item, i) => (
        <ChatMessage key={i} item={item} />
      ))}

      {/* ---------- Chat input ---------- */}
      <div className="absolute left-[1460px] top-[8145px] flex h-[127px] w-[371px] flex-col justify-between rounded-[20px] bg-white px-[30px] py-[20px] shadow-[0px_4px_15px_0px_rgba(0,0,0,0.1)]">
        <span className="font-pretendard text-[18px] leading-[1.4] text-[#717171]">Tell Orchid your task.</span>
        <div className="flex items-center justify-between">
          <button type="button" className="flex border-0 bg-transparent p-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/home/plus-icon.svg" alt="Add" className="h-[15px] w-[15px]" />
          </button>
          <div className="flex items-center gap-[16px]">
            <button
              type="button"
              className="flex items-center border-0 bg-transparent p-0 font-pretendard text-[15px] leading-[1.4] text-black"
            >
              Orchid 1.0
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/home/mic-icon.svg" alt="Voice input" className="h-[17px] w-[12px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
