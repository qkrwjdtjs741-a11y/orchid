"use client";

import { useEffect, useState } from "react";
import ChatContent from "@/components/chat/ChatContent";

const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1898;

export default function ChatScreen() {
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const measure = () => setScale(window.innerWidth / DESIGN_WIDTH);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div
      className="mx-auto bg-[#f6f7f9]"
      style={{
        width: scale === null ? DESIGN_WIDTH : DESIGN_WIDTH * scale,
        height: scale === null ? DESIGN_HEIGHT : DESIGN_HEIGHT * scale,
      }}
    >
      <div
        style={{
          width: DESIGN_WIDTH,
          height: DESIGN_HEIGHT,
          transform: `scale(${scale ?? 1})`,
          transformOrigin: "top left",
          opacity: scale === null ? 0 : 1,
        }}
      >
        <ChatContent />
      </div>
    </div>
  );
}
