import Link from "next/link";

const NAV_ITEMS = [
  { key: "recommend", label: "Recommend", href: "/recommend" },
  { key: "workspace", label: "Workspace", href: "/workspace" },
  { key: "library", label: "Library", href: "/library" },
] as const;

export default function NavBar({ active }: { active?: "recommend" | "workspace" | "library" }) {
  return (
    <div className="flex h-[38px] w-full shrink-0 items-center justify-between">
      <Link href="/home" className="relative block aspect-[596/152] h-[38px] cursor-pointer overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/home/logo.png"
          alt="Orchid"
          className="absolute left-[-11.07%] top-[-193.75%] h-[476.97%] w-[121.64%] max-w-none"
        />
      </Link>

      <nav className="flex items-center gap-[110px] font-pretendard text-[20px] text-black">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={active === item.key ? "font-semibold text-[#7c3aed]" : "font-medium"}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        className="flex items-center gap-[10px] border-0 bg-transparent p-0 font-pretendard text-[20px] font-medium text-black"
      >
        <span>Guest</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/login/chevron.svg" alt="" className="h-[12px] w-[7px] rotate-90" />
      </button>
    </div>
  );
}
