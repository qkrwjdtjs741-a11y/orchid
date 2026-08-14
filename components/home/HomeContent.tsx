import NavBar from "@/components/home/NavBar";
import Sidebar from "@/components/home/Sidebar";
import PromptBox from "@/components/home/PromptBox";
import TrendingStacks from "@/components/home/TrendingStacks";

export default function HomeContent() {
  return (
    <div className="flex h-full w-full flex-col bg-[#f6f7f9] px-[60px] pt-[60px]">
      <NavBar />

      <div className="mt-[75px] flex flex-1 items-start gap-[60px]">
        <Sidebar />

        <div className="flex flex-1 flex-col items-center pt-[83px]">
          <div className="ai-orb-wrap h-[153px] w-[162px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/home/gradient-blob.png" alt="" className="ai-orb-inner" />
          </div>

          <div className="mt-[46px] text-center font-pretendard text-[30px] font-bold leading-[1.4] text-black">
            <p>Good Morning, Guest</p>
            <p>
              How Can I <span className="text-[#7c3aed]">Assist You Today?</span>
            </p>
          </div>

          <div className="mt-[42px]">
            <PromptBox />
          </div>

          <TrendingStacks />
        </div>
      </div>
    </div>
  );
}
