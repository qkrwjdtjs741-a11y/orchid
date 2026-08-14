import HomeContent from "@/components/home/HomeContent";

export default function HomeScreen() {
  return (
    <div className="flex h-screen w-screen items-center justify-center overflow-hidden bg-[#f6f7f9]">
      <div
        className="relative shrink-0"
        style={{
          width: "1920px",
          height: "1080px",
          transform: "scale(min(calc(100vw / 1920px), calc(100vh / 1080px)))",
        }}
      >
        <HomeContent />
      </div>
    </div>
  );
}
