const QUICK_LINKS = [
  { icon: "/home/plus-icon.svg", label: "New Chat", w: 15, h: 15 },
  { icon: "/home/search-icon.svg", label: "Chat Search", w: 16, h: 16 },
  { icon: "/home/folder-icon.svg", label: "Project", w: 18, h: 16 },
];

const RECENT_CHATS = [
  "Instagram reels script and shotlist for a skincare launch",
  "Landing page copy variations for a SaaS pricing page",
  "Figma component naming convention for a design system",
  "Logo concept directions for a boutique coffee brand",
  "Onboarding flow wireframes for a fintech mobile app",
  "Portfolio case study outline for a UX rebrand",
];

export default function Sidebar() {
  return (
    <aside className="flex h-[837px] w-[283px] shrink-0 flex-col rounded-[20px] bg-white px-[35px] pt-[47px] shadow-[0px_4px_15px_0px_rgba(0,0,0,0.1)] font-pretendard">
      <div className="flex flex-col gap-[13px] text-[18px] text-black">
        {QUICK_LINKS.map((link) => (
          <button
            key={link.label}
            type="button"
            className="flex items-center gap-[15px] border-0 bg-transparent p-0 text-left"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={link.icon} alt="" style={{ width: link.w, height: link.h }} />
            <span>{link.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-[38px] flex min-h-0 flex-1 flex-col">
        <h3 className="text-[18px] font-semibold text-black">Recent</h3>
        <ul className="mt-[20px] flex flex-col gap-[17px] text-[18px] text-black">
          {RECENT_CHATS.map((title) => (
            <li key={title} className="sidebar-recent-item">
              <span className="marquee-text">{title}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="mt-[13px] w-fit border-0 bg-transparent p-0 text-left text-[16px] text-[#7c7c7c]"
        >
          see more +
        </button>
      </div>
    </aside>
  );
}
