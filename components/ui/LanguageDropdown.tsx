"use client";

import { useEffect, useRef, useState } from "react";

interface Language {
  code: string;
  label: string;
}

const LANGUAGES: Language[] = [
  { code: "KOR", label: "한국어" },
  { code: "ENG", label: "English" },
  { code: "ITA", label: "Italiano" },
  { code: "POR", label: "Português" },
  { code: "RUS", label: "Русский" },
  { code: "ARA", label: "العربية" },
  { code: "HIN", label: "हिन्दी" },
  { code: "NLD", label: "Nederlands" },
  { code: "TUR", label: "Türkçe" },
  { code: "POL", label: "Polski" },
  { code: "SWE", label: "Svenska" },
  { code: "DAN", label: "Dansk" },
  { code: "NOR", label: "Norsk" },
  { code: "FIN", label: "Suomi" },
];

export default function LanguageDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Language>(LANGUAGES[1]);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  return (
    <div
      ref={rootRef}
      className="absolute left-[771px] top-[986px] h-[18px] w-[141px] font-pretendard text-[15px] text-black"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="absolute inset-0 flex items-center border-0 bg-transparent p-0 text-left"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/login/globe-icon.svg"
          alt=""
          className="absolute left-0 top-[1px] h-[16px] w-[16px]"
        />
        <span className="absolute left-[31px] top-0">{selected.code}</span>
        <span
          className={`absolute left-[81px] top-[6px] h-[7px] w-[12px] transition-transform ${
            open ? "-rotate-90" : "rotate-90"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/login/chevron.svg"
            alt=""
            className="absolute left-1/2 top-1/2 h-[12px] w-[7px] -translate-x-1/2 -translate-y-1/2"
          />
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Language"
          className="absolute bottom-full right-0 z-20 mb-[8px] h-[284px] w-[108px] overflow-y-auto rounded-[10px] border border-black bg-white py-[8px] [scrollbar-color:#D9D9D9_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-[7px] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#D9D9D9] [&::-webkit-scrollbar-track]:bg-transparent"
        >
          {LANGUAGES.map((lang) => (
            <li key={lang.code} role="option" aria-selected={lang.code === selected.code}>
              <button
                type="button"
                onClick={() => {
                  setSelected(lang);
                  setOpen(false);
                }}
                className={`flex h-[29px] w-full items-center whitespace-nowrap border-0 bg-transparent px-[12px] text-left font-pretendard text-[15px] text-black hover:bg-black/5 ${
                  lang.code === selected.code ? "font-semibold" : ""
                }`}
              >
                {lang.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
