import Link from "next/link";
import NavBar from "@/components/home/NavBar";

const FILTER_SECTIONS = [
  {
    title: "Project Type",
    top: 173,
    height: 355,
    items: [
      { label: "All", top: 245 },
      { label: "Web Design", top: 284 },
      { label: "UI/UX", top: 323 },
      { label: "Brand Design", top: 362 },
      { label: "Presentation", top: 401 },
      { label: "Video Design", top: 441 },
      { label: "Other", top: 480 },
    ],
  },
  {
    title: "Tool Used",
    top: 544,
    height: 749,
    items: [
      { label: "All", top: 617 },
      { label: "Midjourney", top: 656 },
      { label: "Spline", top: 695 },
      { label: "Figma AI", top: 735 },
      { label: "Claude", top: 774 },
      { label: "v0 by Vercel", top: 813 },
      { label: "Cursor", top: 852 },
      { label: "Uizard", top: 892 },
      { label: "Galileo AI", top: 931 },
      { label: "ProtoPie", top: 971 },
      { label: "Ideogram", top: 1010 },
      { label: "Gamma", top: 1049 },
      { label: "Beautiful AI", top: 1088 },
      { label: "Runway", top: 1128 },
      { label: "Pika", top: 1167 },
      { label: "ElevenLabs", top: 1206 },
      { label: "CapCut AI", top: 1245 },
    ],
  },
] as const;

const SORT_OPTIONS = [
  { label: "Recently Edited", left: 1147, active: true },
  { label: "Recently Created", left: 1306, active: false },
  { label: "Name (A-Z)", left: 1476, active: false },
  { label: "Name (Z-A)", left: 1601, active: false },
  { label: "Most Tools Used", left: 1725, active: false },
] as const;

const ICON = (n: number) => `/library/icons/icon-${n}.png`;

interface ProjectCard {
  left: number;
  top: number;
  thumbnail: string;
  category: string;
  description: string;
  edited: string;
  tools: string[];
}

const PROJECT_CARDS: ProjectCard[] = [
  {
    left: 515,
    top: 230,
    thumbnail: "/library/thumb-web-design.png",
    category: "Web Design",
    description: "Landing page design + code, with visuals and copy",
    edited: "Edited 2 hours ago",
    tools: [ICON(41), ICON(83), ICON(36), ICON(39), ICON(44), ICON(47)],
  },
  {
    left: 970,
    top: 230,
    thumbnail: "/library/thumb-uiux.png",
    category: "UI/UX",
    description: "Clickable mobile app prototype, with key user flows",
    edited: "Edited 5 hours ago",
    tools: [ICON(36), ICON(114), ICON(115), ICON(39), ICON(45)],
  },
  {
    left: 1425,
    top: 230,
    thumbnail: "/library/thumb-brand.png",
    category: "Brand Design",
    description: "Brand style guide, with logo, color, and typography",
    edited: "Edited 1 day ago",
    tools: [ICON(41), ICON(38), ICON(39), ICON(36)],
  },
  {
    left: 515,
    top: 727,
    thumbnail: "/library/thumb-presentation.png",
    category: "Presentation",
    description: "Pitch deck, with cover-to-closing presentation",
    edited: "Edited 2 days ago",
    tools: [ICON(42), ICON(84), ICON(41), ICON(39)],
  },
  {
    left: 970,
    top: 727,
    thumbnail: "/library/thumb-video.png",
    category: "Video Design",
    description: "15-second product video, with narration and captions",
    edited: "Edited 7 days ago",
    tools: [ICON(54), ICON(37), ICON(43), ICON(46)],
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
      {section.items.map((item) => (
        <div
          key={item.label}
          className="absolute left-[35px] flex items-center gap-[22px]"
          style={{ top: item.top - section.top }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/recommend/checkbox-checked.svg" alt="" className="h-[19px] w-[19px] shrink-0" />
          <span className="whitespace-nowrap font-pretendard text-[18px] leading-[normal] text-black">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function ProjectCardView({ card }: { card: ProjectCard }) {
  return (
    <div
      className="absolute h-[477px] w-[435px] rounded-[20px] bg-white shadow-[0px_4px_15px_0px_rgba(0,0,0,0.1)]"
      style={{ left: card.left, top: card.top }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={card.thumbnail}
        alt=""
        className="absolute left-[23px] top-[23px] h-[219px] w-[389px] rounded-[10px] object-cover"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/library/pin-icon.svg" alt="" className="absolute left-[375px] top-[205px] h-[25px] w-[25px]" />

      <p className="absolute left-[26px] top-[266px] w-[383px] truncate font-pretendard text-[18px] font-semibold leading-[normal] text-black">
        {card.category}
      </p>
      <p className="absolute left-[26px] top-[293px] w-[383px] truncate font-pretendard text-[16px] leading-[normal] text-black">
        {card.description}
      </p>

      <div className="absolute left-[26px] top-[332px] flex items-center gap-[5px]">
        {card.tools.map((icon, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src={icon} alt="" className="h-[30px] w-[30px] shrink-0 rounded-[7px] object-cover" />
        ))}
      </div>

      <p className="absolute left-[26px] top-[377px] whitespace-nowrap font-pretendard text-[14px] leading-[normal] text-[#717171]">
        {card.edited}
      </p>

      <div className="absolute left-[26px] top-[419px] flex h-[32px] w-[186px] items-center justify-center gap-[10px] rounded-[10px] bg-[#d9d9d9]">
        <span className="whitespace-nowrap font-pretendard text-[14px] leading-[1.4] text-black">Open Workspace</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/login/chevron.svg" alt="" className="h-[12px] w-[7px] rotate-90" />
      </div>
      <Link
        href="/chat/new-project"
        className="absolute left-[224px] top-[419px] flex h-[32px] w-[188px] items-center justify-center rounded-[10px] bg-[#d9d9d9]"
      >
        <span className="whitespace-nowrap font-pretendard text-[14px] leading-[1.4] text-black">New Project</span>
      </Link>
    </div>
  );
}

export default function LibraryContent() {
  return (
    <div className="relative h-full w-full bg-[#f6f7f9] font-pretendard">
      <div className="absolute left-[61px] top-[60px] h-[38px] w-[1745px]">
        <NavBar active="library" />
      </div>

      {FILTER_SECTIONS.map((section) => (
        <FilterCard key={section.title} section={section} />
      ))}

      {SORT_OPTIONS.map((option) => (
        <p
          key={option.label}
          className={`absolute top-[173px] flex items-center gap-[15px] whitespace-nowrap font-pretendard text-[16px] leading-[normal] ${
            option.active ? "font-medium text-[#7c3aed]" : "text-[#717171]"
          }`}
          style={{ left: option.left }}
        >
          {option.active && <span className="absolute left-[-15px] top-[7px] h-[5px] w-[5px] rounded-full bg-[#7c3aed]" />}
          {option.label}
        </p>
      ))}

      {PROJECT_CARDS.map((card, i) => (
        <ProjectCardView key={i} card={card} />
      ))}
    </div>
  );
}
